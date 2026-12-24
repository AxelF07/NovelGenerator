import { describe, expect, it, vi, beforeEach } from 'vitest';

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
    removeItem: (key: string) => { data.delete(key); },
  };
}

describe('Disable thinking toggle persistence', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubGlobal('window', { console });
    vi.stubGlobal('localStorage', memoryStorage());
  });

  it('round-trips the toggle through the stored API profile', async () => {
    const { getStoredProviderConfig, saveStoredProviderConfig } = await import('../services/llmService');
    saveStoredProviderConfig({ provider: 'compatible', compatibleModel: 'qwen3-30b', compatibleNoThinking: true, ollamaEndpoint: '/api/ollama', ollamaModel: 'llama3.1' });
    expect(getStoredProviderConfig().compatibleNoThinking).toBe(true);
  });

  it('leaves the default untouched: no stored flag means thinking on', async () => {
    const { getStoredProviderConfig, saveStoredProviderConfig } = await import('../services/llmService');
    expect(getStoredProviderConfig().compatibleNoThinking).toBeUndefined();
    saveStoredProviderConfig({ provider: 'compatible', compatibleModel: 'qwen3-30b', compatibleNoThinking: false, ollamaEndpoint: '/api/ollama', ollamaModel: 'llama3.1' });
    // The explicit false the UI writes is not kept: the reader treats absent as on, exactly like before the toggle.
    expect(getStoredProviderConfig().compatibleNoThinking).toBeUndefined();
  });

  it('carries the toggle to the engine payload for the author and, when chosen, the reader', async () => {
    const { getStoredProviderConfig, getStoredValidatorConfig, saveStoredProviderConfig, saveStoredValidatorConfig } = await import('../services/llmService');
    saveStoredProviderConfig({ provider: 'compatible', compatibleModel: 'gemma-3', compatibleNoThinking: true, ollamaEndpoint: '/api/ollama', ollamaModel: 'llama3.1' });
    saveStoredValidatorConfig({ enabled: true, provider: 'compatible', compatibleModel: 'qwen3-4b', compatibleNoThinking: true, ollamaEndpoint: '/api/ollama', ollamaModel: 'llama3.1' });
    expect(getStoredProviderConfig()).toEqual({ provider: 'compatible', compatibleModel: 'gemma-3', compatibleNoThinking: true, ollamaEndpoint: '/api/ollama', ollamaModel: 'llama3.1' });
    expect(getStoredValidatorConfig()).toEqual({ provider: 'compatible', compatibleModel: 'qwen3-4b', compatibleNoThinking: true, ollamaEndpoint: '/api/ollama', ollamaModel: 'llama3.1' });
  });
});