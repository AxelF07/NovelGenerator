import { readEnvSetting } from './envService';

function connection() {
  const raw = readEnvSetting('COMPATIBLE_BASE_URL');
  if (!raw) throw new Error('Set COMPATIBLE_BASE_URL in API settings (including /v1 when required).');
  const url = new URL(raw);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error('API base URL must be an HTTP(S) address without credentials, query or fragment.');
  const key = readEnvSetting('COMPATIBLE_API_KEY');
  return { base: url.href.replace(/\/+$/, ''), headers: { 'Content-Type': 'application/json', ...(key ? { Authorization: `Bearer ${key}` } : {}) } };
}
/** Every name a server family gives to "answer without reasoning", sent together when thinking is off. */
type ThinkingOffExtras = { chat_template_kwargs?: { enable_thinking: boolean }; reasoning_effort?: string; reasoning?: { enabled: boolean } };
/** Qwen3-style soft switch: recognised by the chat template of reasoning models, ignored by the rest. */
const NO_THINKING_DIRECTIVE = '/no_think\nAnswer directly, without a reasoning trace or <think> tags.';
/**
 * A reasoning model that thought anyway has its trace cut from the answer, closed block or not.
 * Covers the tag styles of the common reasoning models: Qwen3 (</think>),
 * LM Studio / vLLM chat-template traces (`<thinking>`), and `<thought>` wrappers.
 */
function stripThinkBlocks(text: string): string {
  return text
    .replace(/<think>[\s\S]*?(?:<\/thinking>|$)/gi, '')
    .replace(/<thinking>[\s\S]*?(?:<\/thinking>|$)/gi, '')
    .replace(/<thought>[\s\S]*?(?:<\/thought>|$)/gi, '')
    .trim();
}
export async function listCompatibleModels(): Promise<string[]> {
  const { base, headers } = connection();
  const response = await fetch(`${base}/models`, { headers, signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`API model list failed [${response.status}].`);
  const data = await response.json();
  return (Array.isArray(data.data) ? data.data : []).flatMap((m: any) => typeof m?.id === 'string' ? [m.id] : []);
}
export async function generateCompatibleText(prompt: string, system = '', maxTokens = 16384, model = '', temperature = 0.2,
  schema?: object, onDelta?: (text: string) => void, onMetadata?: (metadata: unknown) => void, noThinking = false): Promise<string> {
  if (!model.trim()) throw new Error('Enter an API model ID.');
  const { base, headers } = connection();
  const messages = [{ role: 'system', content: system + (schema ? `\nReturn JSON matching this schema: ${JSON.stringify(schema)}` : '') }, { role: 'user', content: prompt }];
  // Thinking off, in the form each server takes. All the known forms are sent at once; a
  // server that refuses one by name is asked again without it (vLLM and SGLang honour the
  // chat-template kwarg, gateways the reasoning fields, LM Studio the template kwarg or the
  // soft switch). When every field is refused, the soft switch in the system prompt is all
  // that is left, and whatever trace still arrives is stripped from the answer.
  const extras: ThinkingOffExtras = noThinking ? { chat_template_kwargs: { enable_thinking: false }, reasoning_effort: 'none', reasoning: { enabled: false } } : {};
  let withFormat = !!schema, softSwitch = false;
  const buildBody = () => JSON.stringify({
    model,
    messages: softSwitch && noThinking ? [{ role: 'system', content: messages[0].content + '\n\n' + NO_THINKING_DIRECTIVE }, messages[1]] : messages,
    max_tokens: maxTokens, temperature, stream: true, ...extras,
    ...(withFormat && schema ? { response_format: { type: 'json_object' } } : {}),
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 900000);
  try {
    let response = await fetch(`${base}/chat/completions`, { method: 'POST', headers, signal: controller.signal, body: buildBody() });
    for (let tries = 0; !response.ok && (response.status === 400 || response.status === 422) && tries < 4; tries++) {
      const errorBody = await response.text();
      if (extras.chat_template_kwargs && /chat_template_kwargs|enable_thinking/i.test(errorBody)) delete extras.chat_template_kwargs;
      else if (extras.reasoning_effort && /reasoning_effort/i.test(errorBody)) delete extras.reasoning_effort;
      else if (extras.reasoning && /\breasoning\b/i.test(errorBody)) delete extras.reasoning;
      else if (withFormat && schema && /response_format|json_object/i.test(errorBody)) withFormat = false;
      // The server refused something without naming it (vLLM: "Unexpected argument"): drop the
      // thinking fields one by one rather than keep sending a body it already rejected.
      else if (extras.chat_template_kwargs) delete extras.chat_template_kwargs;
      else if (extras.reasoning_effort) delete extras.reasoning_effort;
      else if (extras.reasoning) delete extras.reasoning;
      else if (noThinking && !softSwitch) softSwitch = true;
      else break;
      response = await fetch(`${base}/chat/completions`, { method: 'POST', headers, signal: controller.signal, body: buildBody() });
    }
    if (!response.ok) throw new Error(`Compatible API request failed [${response.status}].`);
    let text = '', finish: string | undefined, usage: unknown;
    if (!/text\/event-stream/i.test(response.headers.get('content-type') || '')) {
      const data = await response.json();
      text = data.choices?.[0]?.message?.content || ''; finish = data.choices?.[0]?.finish_reason; usage = data.usage;
      // Cut the trace before the live callback sees it, so a non-streaming server's answer is
      // clean for the caller and for the stream view alike.
      if (noThinking && text) text = stripThinkBlocks(text);
      if (text) onDelta?.(text);
    } else {
      if (!response.body) throw new Error('API returned no response body.');
      const reader = response.body.getReader(), decoder = new TextDecoder();
      let pending = '', ended = false;
      const take = (line: string) => {
        if (!line.startsWith('data:')) return;
        const payload = line.slice(5).trim();
        if (payload === '[DONE]') { ended = true; return; }
        if (!payload) return;
        const data = JSON.parse(payload);
        if (data.error) throw new Error('Compatible API reported a stream error.');
        if (data.usage) usage = data.usage;
        const choice = data.choices?.[0];
        if (choice?.finish_reason) finish = choice.finish_reason;
        if (typeof choice?.delta?.content === 'string') { text += choice.delta.content; onDelta?.(choice.delta.content); }
      };
      for (;;) {
        const part = await reader.read();
        pending += part.done ? decoder.decode() : decoder.decode(part.value, { stream: true });
        const lines = pending.split(/\r?\n/); pending = lines.pop() || ''; lines.forEach(take);
        if (part.done) break;
      }
      take(pending);
      if (!ended && !finish) throw new Error('Compatible API stream ended before completion; partial response rejected.');
    }
    onMetadata?.({ usage, finish_reason: finish });
    if (finish === 'length') throw new Error('Compatible API output reached its token limit; partial response rejected.');
    if (noThinking) text = stripThinkBlocks(text);
    if (typeof text !== 'string' || !text.trim()) throw new Error('Compatible API returned no text content.');
    return text;
  } catch (error) {
    if (error instanceof Error && (error.message === 'fetch failed' || error.name === 'AbortError')) {
      const code = (error as Error & { cause?: { code?: string } }).cause?.code;
      throw new Error(`Cannot connect to Compatible API at ${base}. ${error.name === 'AbortError' ? 'The request timed out.' : code === 'ECONNREFUSED' ? 'Connection refused: the API server is not listening at this address.' : 'Check that the API server is running and the base URL is correct.'}`);
    }
    throw error;
  } finally { clearTimeout(timer); controller.abort(); }
}