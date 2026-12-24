# Cover and graphics material requirements (Cover Specifications)

> How to make covers for each format, safe zones, the checklist and A/B tests — see [COVER_DESIGN_GUIDE.md](COVER_DESIGN_GUIDE.md).

> **The key DPI rule:**
> **Online** (screen): DPI has no effect — only pixel dimensions matter. The DPI field in the file can be 72 or 300; the image does not change because of it.
> **Offline** (print): **300 DPI strictly required** — and in real pixels, not in a metadata field.

---

# ONLINE (screen)

Common to all online formats: color **RGB / sRGB**, files **JPG or PNG** (exceptions noted), DPI does not matter.

## 1. Digital books and audio

| Format / Platform | Resolution (px) | Ratio | DPI | File and limits | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **eBook cover (Amazon KDP)** | `1600 × 2560` | 1:1.6 | not important | JPG or TIFF (PNG is not accepted), RGB, < 50 MB | Min. 625 × 1000, max. 10,000 px per side. Also suitable for Apple Books, Kobo, Google Play |
| **Audiobook cover (ACX / Audible)** | `3000 × 3000` (min. `2400 × 2400`) | 1:1 | min. 72 | JPG / PNG / TIF, RGB 24-bit, **≤ 8 MB** | Strictly square, full bleed, no borders. Title and author required. No barcodes/QR, prices, duration, Audible branding. Bottom-right corner reserved for the "Only from Audible" badge |
| **Audiobook cover (Google Play Books)** | `3000 × 3000` | 1:1 (recommended) | min. 72 | JPG / PNG | 1024–7200 px per side acceptable |

## 2. Video and YouTube

| Material type | Resolution (px) | Ratio | DPI | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **YouTube video cover** | `1280 × 720` | 16:9 | not important | Video thumbnail, JPG/PNG, up to 2 MB, min. width 640 px. Bottom-right corner covered by the timecode |
| **YouTube video frame** | `1920 × 1080` | 16:9 | not important | Full HD slide / title card / background for the video sequence |

## 3. Social networks, promo and marketing

| Format | Resolution (px) | Ratio | DPI | Platforms | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Feed post (vertical)** | `1080 × 1350` | 4:5 | not important | Instagram, Facebook | In the Instagram profile grid the preview is cropped to 3:4 — keep important content centered |
| **Square post** | `1080 × 1080` | 1:1 | not important | Instagram, VK, Facebook, Telegram | — |
| **Stories, Reels, Shorts, TikTok** | `1080 × 1920` | 9:16 | not important | Vertical full-screen content | Top (~250 px), bottom (~480–660 px) and right column (~120–180 px) are covered by the interface |
| **X / Twitter post image** | `1600 × 900` | 16:9 | not important | X / Twitter, feed | Up to 5 MB. **This is not the profile header** — the header is `1500 × 500` (3:1) |
| **Pinterest pin** | `1000 × 1500` | 2:3 | not important | Pinterest | Up to 20 MB; pins longer than 1:2.1 are cropped in the feed |

---

# OFFLINE (print)

## 4. KDP Paperback print covers — common requirements

| Parameter | KDP requirement |
| :--- | :--- |
| File | **A single PDF**: back cover + spine + front cover as one image. Recommended ≤ 40 MB (hard limit 650 MB) |
| Resolution | **Min. 300 DPI**, layout images at 100% scale |
| Color | **CMYK**. Do not mix color spaces; convert spot colors to CMYK. KDP removes ICC profiles — do not rely on them |
| Bleed | **0.125" (38 px)** top, bottom and outer edges — the background must extend past the trim line |
| Safe zone | Text and important content — **no closer than 0.125" (38 px) to the trim line**, i.e. ≥ 75 px from the file edge. Borders are not recommended; if present — ≥ 0.25" from trim |
| Spine | Spine text only if **more than 79 pages**; text offset from the folds ≥ 0.0625" (≈ 19 px) |
| ISBN barcode | Bottom-right corner of the back cover; leave a free area of ≈ **2" × 1.2" (600 × 360 px)**. If no own barcode is given, KDP places one automatically |
| Fonts | Min. 7 pt, embedded in the PDF; transparencies flattened; no trim marks or template layer |

## 5. Wrap sizes (300 DPI, **white paper**)

Size = bleed + back + spine + front + bleed. Spine = pages × **0.002252"** (white paper).
⚠️ **For cream paper** (0.0025"/page) the spine is thicker — these sizes do not apply; recompute in the [KDP calculator](https://kdp.amazon.com/cover-calculator).

### 5 × 8 inch format (Trim Size 5" × 8")

| Page count | Wrap resolution (px) | Spine (px) | DPI |
| :--- | :--- | :--- | :--- |
| **150 pages** | `3176 × 2475` | 101 | 300 |
| **200 pages** | `3210 × 2475` | 135 | 300 |
| **250 pages** | `3244 × 2475` | 169 | 300 |
| **300 pages** | `3278 × 2475` | 203 | 300 |
| **350 pages** | `3311 × 2475` | 236 | 300 |
| **400 pages** | `3345 × 2475` | 270 | 300 |

### 5.5 × 8.5 inch format (Trim Size 5.5" × 8.5")

| Page count | Wrap resolution (px) | Spine (px) | DPI |
| :--- | :--- | :--- | :--- |
| **150 pages** | `3476 × 2625` | 101 | 300 |
| **200 pages** | `3510 × 2625` | 135 | 300 |
| **250 pages** | `3544 × 2625` | 169 | 300 |
| **300 pages** | `3578 × 2625` | 203 | 300 |
| **350 pages** | `3611 × 2625` | 236 | 300 |
| **400 pages** | `3645 × 2625` | 270 | 300 |

### 6 × 9 inch format (Trim Size 6" × 9")

| Page count | Wrap resolution (px) | Spine (px) | DPI |
| :--- | :--- | :--- | :--- |
| **150 pages** | `3776 × 2775` | 101 | 300 |
| **200 pages** | `3810 × 2775` | 135 | 300 |
| **250 pages** | `3844 × 2775` | 169 | 300 |
| **300 pages** | `3878 × 2775` | 203 | 300 |
| **350 pages** | `3911 × 2775` | 236 | 300 |
| **400 pages** | `3945 × 2775` | 270 | 300 |

> The front of a print cover is larger than the eBook cover (for 6×9 with bleed ≈ `1838 × 2775` px). The `1600 × 2560` source is too small for print — prepare the master image at high resolution.

---

## What was fixed compared to the previous version

| Was | Now | Why |
| :--- | :--- | :--- |
| eBook KDP — 300 DPI | DPI does not matter | Screen format; KDP evaluates only pixels (the help page says 72) |
| ACX — `3000 × 3000` without caveats | Min. `2400 × 2400`, 3000 recommended; ≤ 8 MB | Official ACX help |
| `1600 × 900` — "X profile header" | Post image; the header is `1500 × 500` | Different formats |
| Print: "CMYK or sRGB with profile" | CMYK only | KDP requires CMYK and removes profiles |
| Print: 0.25" safe zone for everything | Text ≥ 0.125" from trim; 0.25" — only for borders | Official KDP help |
| Not specified | Sizes — for white paper; recompute for cream | The cream-paper spine is thicker |
| Barcode "with margin from edges" | Area ≈ 2" × 1.2" in the bottom-right corner of the back cover | Concrete size |