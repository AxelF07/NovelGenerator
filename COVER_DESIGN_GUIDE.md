# Cover and promo graphics design guide (Cover Design Guide)

> A practical companion to [COVER_SPECIFICATIONS.md](COVER_SPECIFICATIONS.md): there are the sizes, here is how to make a cover that passes moderation and sells.
>
> **Verification status (October 2026):** KDP (eBook and Paperback), ACX and Google Play Books requirements were checked against official help pages. YouTube, Instagram/Facebook, TikTok, X and Pinterest requirements come from third-party references that sometimes disagree with each other; disputed figures are marked ⚠️ — verify against official pages before uploading (list at the end).

---

## 0. The main points in five items

1. **A cover is advertising, not an illustration.** Its job is to say "genre + mood + promise" in half a second at a ~100 px thumbnail and to trigger a click.
2. **Genre is read before the title.** The buyer first recognizes "theirs" (palette, font, image type), then reads. A cover that is too original and falls outside the genre sells worse.
3. **One focus, at most three levels of text.** Title → author → (subtitle/series/tagline). Everything else is noise.
4. **Check at thumbnail size.** If the title is unreadable and the genre unclear at 100–150 px width, redo it.
5. **DPI matters only for print.** For screens only pixels count (details in section 2).

---

## 1. Format summary table

| Format | Size, px | Ratio | DPI | Color | File | Key constraint |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| eBook (Amazon KDP) | `1600 × 2560` | 1:1.6 | not important (KDP says 72; 300 does not hurt) | RGB (sRGB) | JPG / TIFF | < 50 MB; min. 625×1000, max. 10000 per side |
| Audiobook (ACX/Audible) | `3000 × 3000` (min. 2400×2400) | 1:1 | min. 72 | RGB, 24-bit | JPG / PNG / TIF | **≤ 8 MB**; no borders, no barcodes, no Audible branding |
| Audiobook (Google Play Books) | `3000 × 3000` (1024–7200 acceptable) | 1:1 recommended | min. 72 | RGB | JPG / PNG | — |
| KDP Paperback print | see section 4 | wrap | **300 required** | CMYK | **a single PDF** | bleed 0.125", text ≥ 0.125" from trim, recommended ≤ 40 MB |
| YouTube thumbnail | `1280 × 720` | 16:9 | not important | sRGB | JPG / PNG | ≤ 2 MB ⚠️; min. width 640 |
| YouTube frame / title card | `1920 × 1080` | 16:9 | not important | sRGB (Rec.709 for video) | PNG for editing | — |
| 4:5 post (Instagram, Facebook) | `1080 × 1350` | 4:5 | not important | sRGB | JPG / PNG | cropped to 3:4 in the Instagram profile grid ⚠️ |
| Square post | `1080 × 1080` | 1:1 | not important | sRGB | JPG / PNG | — |
| Stories / Reels / TikTok | `1080 × 1920` | 9:16 | not important | sRGB | JPG / PNG / MP4 | top and bottom covered by the interface |
| X / Twitter (in-stream image) | `1600 × 900` | 16:9 | not important | sRGB | JPG / PNG | ≤ 5 MB ⚠️. The profile header is a different format: `1500 × 500` (3:1) |
| Pinterest pin | `1000 × 1500` | 2:3 | not important | sRGB | JPG / PNG | ≤ 20 MB ⚠️; taller than 1:2.1 gets cropped |

---

## 2. Where DPI matters and where it does not

| Situation | Does DPI matter | Why |
| :--- | :--- | :--- |
| Print (Paperback, Hardcover, posters) | **Yes, 300 dpi required** | DPI sets the physical size: 6" × 300 dpi = 1800 px. Less — blur on paper; KDP warns or rejects |
| eBook, audiobook, social networks, YouTube | **No** | The screen shows pixels. A 1600×2560 file at 72 and at 300 dpi is the same picture |
| Platform requirement "min. 72 dpi" (ACX, Google) | Formally yes | It is a metadata check. Set 72 or 300 in the field — it does not affect the image |

**Traps:**
- Changing 72 → 300 dpi in metadata without adding pixels changes nothing. For print you must *have* 300 pixels per inch of physical size.
- Stretching a small image to the needed size is bad: blur and artifacts appear. Work at the original size or larger; when short, use AI upscaling and check the result at 100%.
- For print, source images must be placed in the layout at 100% scale (KDP requirement).

---

## 3. Formats in detail

### 3.1. eBook — Amazon KDP (1600 × 2560)

| Parameter | Value |
| :--- | :--- |
| Purpose | The book's main storefront: Amazon search results, product page, Kindle library, Amazon Ads |
| Size | `1600 × 2560` px (KDP ideal); minimum 625×1000, maximum 10,000 per side |
| DPI / color | DPI does not matter; RGB (sRGB). Do not upload CMYK |
| File | JPG (quality 90–100) or TIFF, < 50 MB |
| Safe zone | Not official, but practical: ~80–100 px from the edges. In Amazon thumbnails, icons and badges sometimes overlay the corners. Thin elements near the edge "dissolve" on the site's white background — give a light cover a 3–4 px gray border (KDP recommends a border for very light covers) |
| Where it is seen | **At ~60–160 px width** in search results and recommendations. Design for that size, not for full view |

**Composition:**
- One dominant (figure, object, symbol) centered or on the rule of thirds.
- Title in the top or bottom third, occupying 25–40% of the cover height together with the author.
- Author name: large if the name sells (a brand), otherwise smaller than the title.
- Series and number — a small badge or plate ("Book 1"), often at the top.

**Typography:**
- 1–2 typefaces maximum. Title — a bold font with high contrast against the background.
- Minimum title line height: letters ≥ 8–10 px at a 100 px wide thumbnail (i.e. ~200+ px in the original for short titles).
- Outline, shadow, glow — only to separate text from background, without decorative excess.
- Thin serifs and handwritten fonts for long titles read poorly at thumbnail size.

**Images:** a photo or illustration licensed for commercial use (stock, own works, AI images with rights and platform rules checked). No watermarks, third-party logos, brands.

**What to avoid:** small text, review quotes in a fine font, reviews and three-line taglines, many objects, dark on dark, text over a detailed background without a backing plate, the word "free"/prices/mentions of other stores.

### 3.2. Audiobook — ACX/Audible and Google Play Books (3000 × 3000)

| Parameter | ACX / Audible (official) | Google Play Books (official) |
| :--- | :--- | :--- |
| Size | min. `2400 × 2400`, recommended `3000 × 3000` | 1024–7200 px per side, square recommended |
| Ratio | **strictly 1:1**, image fills the whole area (no margins or borders) | 1:1 recommended |
| DPI | min. 72 | min. 72 |
| Color | RGB, ≥ 24-bit | RGB |
| File | JPG / PNG / TIF, **≤ 8 MB** | JPG / PNG |
| Required | title and author clearly visible; title matches the listing | — |
| Forbidden (ACX) | blurriness, Audible branding, watermarks, third-party images without rights, photos of physical media and mentions of other formats, stores and sites, duration and prices, **barcodes and QR**, print book wraps, indecency | — |

**Special ACX safe zone:** Audible may place an "Only from Audible" badge in the **bottom-right corner**, taking up to ~41% of the width and height from the corner. → Do not place the title and author name in the bottom-right quadrant.

**How to adapt from eBook (1:1.6 → 1:1):**
- Do not squeeze or center-crop the eBook cover — text will be lost.
- Rebuild: extend the background horizontally (paint in, AI outpainting), keep the dominant, rebuild the text. The title is often better placed across the top, the author at the bottom left.
- An "Audiobook" / "Read by [name]" mark may be added (if the narrator's name sells), but do not mention duration.

### 3.3. KDP Paperback print cover (wrap)

| Parameter | Value (KDP, official) |
| :--- | :--- |
| Structure | **A single PDF**: back cover + spine + front cover, as one image |
| Bleed | 0.125" (3.2 mm = **38 px** at 300 dpi) top, bottom and outer edges |
| Safe zone | Text and important elements — **no closer than 0.125" to the trim line** (i.e. ≥ 75 px from the file edge). Borders are not recommended; if present — ≥ 0.25" from trim |
| Spine | Spine text only at **> 79 pages** (Cover Creator — from 80). Text offset from each spine edge — ≥ 0.0625" (≈ 19 px) |
| Resolution | **Min. 300 dpi**, images in the layout at 100% scale |
| Color | **CMYK**; do not mix color spaces; convert spot colors to CMYK. KDP removes embedded ICC profiles |
| Font | Min. 7 pt; fonts embedded |
| PDF | Flattened transparencies, no trim marks, color bars, template text or protection; < 650 MB (recommended ≤ 40 MB) |
| Barcode | If none of your own — KDP places one in the bottom-right corner of the back cover. Leave a free area of ≈ 2" × 1.2" (≈ 600 × 360 px) with trim offset |

**Width formula:** `bleed + back + spine + front + bleed`. Spine = pages × paper coefficient:
- white b/w — **0.002252"/page**; cream — **0.0025"/page**; premium color — 0.002347"/page; standard color — 0.002252"/page.
- Sizes in `COVER_SPECIFICATIONS.md` are computed **for white paper**. For cream the spine is thicker — recompute with the KDP calculator.

**Pixel marking (white paper, 300 dpi):**

| Pages | Spine, px | 5×8: front starts at x = | 5.5×8.5: x = | 6×9: x = |
| :--- | :--- | :--- | :--- | :--- |
| 150 | 101 | 1639 | 1789 | 1939 |
| 200 | 135 | 1673 | 1823 | 1973 |
| 250 | 169 | 1707 | 1857 | 2007 |
| 300 | 203 | 1741 | 1891 | 2041 |
| 350 | 236 | 1774 | 1924 | 2074 |
| 400 | 270 | 1808 | 1958 | 2108 |

(Back cover: from x = 0 to 38 + trim width × 300; the spine immediately follows it. Verify against the downloaded KDP template — that is the source of truth.)

**Back cover (sells like the blurb on the book page):**
- One-line hook headline → 120–180-word blurb → 1–2 short review quotes / "For fans of X" → author photo/line (optional).
- Text on an even backing plate or darkened background, 10–12 pt, line spacing 1.3–1.4.

**Spine:** title + author (+ publisher logo), read top to bottom (English-language standard). Do not place text exactly at the edge — the spine may shift by ±0.0625".

### 3.4. YouTube — thumbnail (1280 × 720) and frame (1920 × 1080)

| Parameter | Value |
| :--- | :--- |
| Purpose | The thumbnail is the main CTR factor for the video (book trailer, chapter reading, channel audiobook). The frame — title card, slides, background for a static audiobook video |
| File | JPG/PNG, thumbnail ≤ 2 MB ⚠️ (if the PNG is larger — export at JPG 85–90) |
| Safe zone | Bottom-right corner (~200×60 px) covered by the timecode; bottom strip — the watched-progress bar. Do not put text there |

**What sells on YouTube:**
- 1 face with an expressed emotion **or** 1 large object + 2–4 words of text (no more).
- Thumbnail text should not duplicate the video title — it complements it ("THE WHOLE BOOK", "CHAPTER 1", "18+ HORROR").
- High contrast and saturation: thumbnails are viewed on both dark and light interface backgrounds.
- For an audiobook: book cover left/right + large "AUDIOBOOK" + genre atmosphere in the background.

**What to avoid:** clickbait that does not match the content (lowers retention and thus impressions), small text, half-screen logos, the "collage of five pictures" effect.

### 3.5. Instagram / Facebook — 4:5 post (1080 × 1350) and square (1080 × 1080)

| Parameter | Value |
| :--- | :--- |
| Purpose | Book announcement, quotes, carousels (chapter previews, characters), ads |
| Cropping | The Instagram profile grid shows the preview at 3:4 ⚠️ (since 2025) — 4:5 loses slightly at the sides; keep text within the central ~90% |
| Safe zone | ~60–80 px from the edges; for ads — leave room for the caption at the bottom |

**What works:**
- 4:5 takes more feed space than a square — preferred for announcements.
- A book mockup (eBook on a phone / paper book in hands / on a table) works better than the bare cover.
- Carousel: 1st slide — a hook ("If you liked X…"), then quotes, characters, the last — cover + CTA ("Link in profile").
- Quotes: 1 phrase ≤ 25 words, large, in the cover's signature palette.

### 3.6. Stories, Reels, TikTok (1080 × 1920)

| Zone | What is there | Recommendation ⚠️ (source figures disagree) |
| :--- | :--- | :--- |
| Top | account name, progress bar | do not put anything important in the top ~250 px |
| Bottom | caption, music, CTA (in ads) | do not put anything important in the bottom ~480–660 px (TikTok more than Instagram) |
| Right | likes, comments, reposts | free column ~120–180 px |
| Safe area | — | roughly the central **840 × 1100 px** — universal for both platforms |

**What works:** the first second/frame = a hook (a large phrase from the book, a question, "POV:"). The cover — at the end or as a "prop" in the frame. Text in large blocks, 1 phrase per screen. For the Reels "cover" (grid preview) — the central part of the frame must survive cropping to 3:4/1:1.

### 3.7. X / Twitter (1600 × 900)

- 1600×900 — in-stream post image, 16:9; shown in full in the feed. The profile header is a separate 1500×500 (3:1) format, partially covered on mobile by the avatar at the bottom left.
- What works: cover + mockup on a neutral/genre background + 1 line (release date, "out now", price promo). Less text than on Instagram — the post carries text anyway.
- File ≤ 5 MB ⚠️, JPG/PNG.

### 3.8. Pinterest (1000 × 1500)

- 2:3 — the standard; taller than 1:2.1 gets cropped in the feed. ≤ 20 MB ⚠️.
- Pinterest is a search engine: a pin needs a **text overlay with the key phrase** ("Dark fantasy for fans of…", "Books similar to…"), plus a description and alt text with keywords.
- What works: a book mockup in an atmospheric scene (coffee, blanket, candles — "aesthetic"), roundups ("5 books for autumn" with yours among them), quotes on a genre background.
- Vertical composition: image on top ~60%, text block at the bottom; logo/site small at the bottom.

---

## 4. Genre expectations (what the genre "shouts")

| Genre | Palette | Font | Image | Typical mistake |
| :--- | :--- | :--- | :--- | :--- |
| Thriller / detective | dark, high contrast, red/yellow accent | large bold grotesque, caps | lone figure from behind, city, road, house, fog | too "artsy", small title |
| Horror | black, rust, sickly green | torn, "aged", condensed | one ominous object/silhouette, lots of negative space | overloaded with blood and monsters |
| Romance (contemporary) | pastel or bright | scripts + grotesque | couple, illustrated characters (trend) or torso | stock photo "like everyone else's" |
| Romantic fantasy (romantasy) | deep (burgundy, gold, emerald) | decorative serifs, ornament | symbol/object (dagger, crown, flower) or couple, ornament, foil effect | flat, without "expensive" details |
| Epic fantasy | rich, atmospheric | serifs with character | hero in a landscape, weapon, castle | movie-cliché font |
| Science fiction | cold blue/orange, neon | geometric grotesque, wide | ships, planets, future city, figure in scale | low-quality 3D render |
| Literary prose | restrained, lots of air | elegant serifs, typographic cover | abstraction, minimalism, collage | excessive "genre-ness" |
| Young Adult | bright, gradients | trendy display fonts | symbol, illustration, face large | looks "childish" |
| Non-fiction / self-help | 1–2 bright colors on white/black | very large bold grotesque | minimum or an icon, text = image | long subtitle in a fine font |

**How to check the genre:** open the top-20 bestsellers of your subcategory on Amazon, lay their thumbnails next to your cover. Yours should look "at home" in that row, yet differ by 1–2 elements (accent color, composition).

---

## 5. How to adapt one idea to different ratios

**Principle:** do not make a "picture" but a **set of layers** (key visual) from which any format is assembled.

1. **Master asset:** illustration/background with margin at the edges (4000+ px per side preferred, extensible background), the dominant on a separate layer.
2. **Text blocks** as separate layers: title (horizontal and vertical/stacked versions), author, series, tagline.
3. **Layout rules:**

| From → To | How |
| :--- | :--- |
| 1:1.6 (eBook) → 1:1 (audio) | paint the background in at the sides; title — across the top; badges not in the bottom-right corner |
| eBook → 16:9 (YouTube, X) | cover/mockup at 1/3 of the width + background from the master asset + 2–4 large words on the remaining 2/3 |
| eBook → 4:5 / 1:1 | book mockup centered on an atmospheric background; text at top or bottom |
| eBook → 9:16 | dominant centered, text in the safe zone, top/bottom — background continuation |
| eBook → 2:3 (Pinterest) | nearly the same ratio: cover/mockup on top, text plate with the key phrase below |
| eBook → print | front = eBook cover at 300 dpi (1838×2775 for 6×9 with bleed — a larger source is needed!), back and spine — background continuation |

4. **Series and brand consistency:** same fonts, same palette, the author name in the same place on all books of the series.

> ⚠️ The print front cover is larger than the eBook cover: 6×9" + bleed at 300 dpi ≈ 1838 × 2775 px. The 1600×2560 source is too small for print — prepare the master at high resolution right away.

---

## 6. Pre-upload checklist

**General**
- [ ] Exact pixel size for the platform; ratio without distortion.
- [ ] Color: sRGB for screen, CMYK for KDP print.
- [ ] File format and weight within the limit (ACX ≤ 8 MB, YouTube ≤ 2 MB, KDP eBook < 50 MB).
- [ ] Thumbnail check: reduce to 100–150 px width — title readable, genre clear.
- [ ] Check in b/w (desaturation) — text/background contrast preserved.
- [ ] Check on white and black interface backgrounds (light/dark theme).
- [ ] Spelling check in title, author name, subtitle; match with the metadata.
- [ ] Rights to all images and fonts (commercial license); no watermarks, third-party brands, logos.
- [ ] No prices, "free", links, QR, mentions of other stores (for KDP/ACX).

**eBook (KDP)**
- [ ] 1600×2560, JPG/TIFF, RGB.
- [ ] Light cover — with a thin gray border so it does not blend into the white background.

**Audiobook (ACX/Google)**
- [ ] Exactly square, no margins or borders; ≥ 2400 px (3000 preferred).
- [ ] Bottom-right corner free of text (Audible badge).
- [ ] No barcode, not a print wrap, no duration.

**Print (KDP Paperback)**
- [ ] Size from the KDP calculator/template for the **exact** page count and **paper type**.
- [ ] Background extends into the 0.125" bleed on all outer sides.
- [ ] Text ≥ 0.125" from trim; on the spine — ≥ 0.0625" from the folds; spine text only at > 79 pages.
- [ ] Barcode area free.
- [ ] 300 dpi, CMYK, fonts embedded, transparencies flattened, no trim marks or template layer.
- [ ] One PDF, ≤ 40 MB recommended.
- [ ] Ordered a proof copy — colors on paper are darker than on screen; raise the brightness of dark scenes.

**Social networks / video**
- [ ] Text in the safe zone (9:16 — center; YouTube — not in the bottom-right corner).
- [ ] 2–4 words on the YouTube thumbnail, not duplicating the video title.
- [ ] Pinterest: text overlay with keywords + description + alt text.

---

## 7. A/B testing

| Where | Tool | What to measure | How |
| :--- | :--- | :--- | :--- |
| Amazon KDP | KDP has no built-in cover A/B — use Amazon Ads + sequential swapping | Ad CTR (impressions → clicks), page conversion (clicks → sales/KENP) | Two campaigns with identical keywords and bids, different periods/books; or swap the cover for 2–4 weeks with stable advertising |
| Amazon (brand authors) | Manage Your Experiments (A+ Content, headline, images) — not available to all accounts, check | conversion | If available — the cleanest test |
| Facebook / Instagram Ads | A/B test in Ads Manager | link CTR, CPC, cost per sale | One audience, one copy, **only** the creative differs; budget ≥ 50–100 clicks per variant |
| YouTube | "Test & Compare" in YouTube Studio (up to 3 thumbnails) | watch time share | Built-in test, wait for completion |
| Pinterest | several pins for one link | link clicks, saves | 3–5 design variants of one pin |
| Before publication | a poll (PickFu and similar, reader newsletter, genre communities) | choice + "why" comments | Show at thumbnail size next to competitors, not at full size |

**Rules:**
- Change **one variable** at a time (background / title font / accent color / dominant).
- Test large differences first (concept), then small ones (shade, size).
- Minimum ~100 clicks or ~1000 impressions per variant before conclusions; smaller samples are noise.
- Account for seasonality and promotions: do not compare a discount week with a regular one.
- Cover + blurb + price work together: if CTR is high but sales are absent, the problem is in the blurb/price/reviews, not the cover.

---

## 7.1. Built-in tools of the NovelGenerator Cover Studio

The NovelGenerator generator embeds a self-contained cover creation and verification workflow (stage 4):

### Step-by-step process (3 tabs):
1. **1. Art & Realism**:
   - **Generate or upload a 2:3 4K master** without text, with an interactive focal-point cropping choice.
   - **De-Plastic & CodeFormer**: removal of the AI-diffusion "plastic doll skin" effect. The CodeFormer neural network (ONNX on Apple Silicon CoreML/MPS) restores skin pores, micro-relief and eye sharpness with adjustable accuracy (*fidelity*).
   - **35mm film grain**: frequency separation and overlay of dual-scale cinematic grain with compression of waxy highlights. The *Compare Original* button lets you instantly assess the before/after restoration difference.

2. **2. Typography & 3D**:
   - **Smart Art Director**: scans the art's lighting and negative space, automatically suggesting a harmonious palette and placement.
   - **Genre style presets**: instant font and shadow stylization.
   - **3D Depth Typography (`Depth-Anything-V2`)**: the depth neural network builds a distance map and places the book title behind foreground objects (character shoulders, trees, arches) with a fine mask cut threshold.
   - **YouTube 16:9 composition**: *Editorial Left* layout with a book badge ("FULL AUDIOBOOK", "PREMIERE") and protection of the bottom-right timecode zone.

3. **3. Review & Export**:
   - **Aesthetic & CTR Scorer (`cafe_aesthetic`)**: automatic aesthetic score from 0 to 10, contrast and smartphone legibility measurement with text recommendations.
   - **YouTube mobile feed simulator**: view the thumbnail at real smartphone screen scale with timecode and channel avatar.
   - **YouTube Studio A/B/C Pack**: generation of 3 contrasting cover archetypes (Amber, Crimson, Gold) for the native split test in YouTube Studio Test & Compare.
   - **Export of 14 formats**: download individual files or a single `.zip` for Amazon KDP eBook, ACX Audible, social networks and 300 DPI KDP Paperback print wraps.

---

## 8. Format takeaways in one phrase

| Format | One phrase |
| :--- | :--- |
| eBook KDP | Genre + title readable at 100 px; RGB JPG 1600×2560 |
| ACX/Audible | Rebuilt (not cropped) square 3000×3000, ≤ 8 MB, bottom-right corner free |
| Google Play audio | The same square as for ACX |
| KDP Paperback | KDP template for the exact page count and paper, CMYK, 300 dpi, bleed, safe zone, proof copy |
| YouTube | Face/object + 2–4 words, contrast, nothing in the bottom-right corner |
| Instagram/Facebook | 4:5, book mockup, carousels with a hook on the first slide |
| Stories/Reels/TikTok | Hook in the first second, all text in the center of the frame |
| X | 16:9 mockup + 1 line; profile header — separate 1500×500 |
| Pinterest | 2:3, text overlay with keywords, "aesthetic" mockup |

---

## 9. Official sources

**Checked when compiling:**
- Amazon KDP — eBook cover: <https://kdp.amazon.com/en_US/help/topic/G200645690>
- Amazon KDP — paperback/hardcover cover (bleed, spine, PDF, CMYK): <https://kdp.amazon.com/en_US/help/topic/G201953020>
- Amazon KDP — trim size, bleed, margins: <https://kdp.amazon.com/help/topic/G201834560>
- Amazon KDP — cover calculator and templates: <https://kdp.amazon.com/cover-calculator>
- ACX — cover art requirements: <https://help.acx.com/s/article/cover-art-requirements>
- Google Play Books Partner — book file guidelines: <https://support.google.com/books/partner/answer/3424254>

**Verify before uploading (in this document — from third-party references):**
- YouTube — custom thumbnails: <https://support.google.com/youtube/answer/72431>
- YouTube — Test & Compare: <https://support.google.com/youtube/answer/13861714>
- Meta (Instagram/Facebook) — Ads Guide with specs and safe zones: <https://www.facebook.com/business/ads-guide>
- TikTok — In-Feed Ads specs and safe-zone template: <https://ads.tiktok.com/help/>
- X — media best practices: <https://developer.x.com/en/docs/x-api/v1/media/upload-media/uploading-media/media-best-practices>
- Pinterest — product/ad specs: <https://business.pinterest.com/creative-best-practices/> and <https://help.pinterest.com/en/business/article/pinterest-product-specs>

**Third-party references used for social networks (not the primary source):** thumbnailtest.com (YouTube), metricool.com and linearity.io (X), recurpost.com and help.hopperhq.com (Instagram grid), postfa.st and ayrshare.com (Pinterest), socialync.io and houseofmarketers.com (9:16 safe zones).