# Bánh Mì Má Lúm — Design Spec

A single-page restaurant website for an authentic Vietnamese bánh mì shop in Prague's SAPA market. Dark, moody, premium Asian street-food aesthetic — black lacquer + gold foil + terracotta accents. Editorial typography. Calm, cinematic motion.

---

## 1. Brand & Voice

- **Name:** Bánh Mì Má Lúm
- **Location:** SAPA market, Libušská 319/126, Praha-Libuš
- **Vibe:** High-end Vietnamese street food. Warm, authentic, mysterious. NOT a flashy startup — a dim, atmospheric restaurant entrance.
- **Three feelings, in order, on load:**
  1. "Wow, this is beautiful." (≤ 2s)
  2. "I want to eat bánh mì right now." (≤ 10s)
  3. "This place is legit authentic." (after scroll)
  4. "How do I order?" — guided to the Wolt CTA naturally.

---

## 2. Visual Language

### Colors (CSS custom properties — `:root`)

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0d0a06` | Page background, near-black with warm undertone |
| `--bg-2` | `#15110a` | Section variant |
| `--bg-3` | `#1d1810` | Deep cards / map fallback |
| `--surface` | `#1a150d` | Card top gradient |
| `--surface-2` | `#221b11` | Card bottom gradient |
| `--gold` | `#d4a843` | Primary accent — baguette crust |
| `--gold-soft` | `#e8c66a` | Hover / highlight |
| `--gold-deep` | `#a07f2a` | Pressed / line gradients |
| `--red` | `#c84b2f` | Heat / Wolt CTA |
| `--red-deep` | `#a23a23` | Red hover variant |
| `--cream` | `#f5f0e8` | Primary text (rice paper) |
| `--cream-muted` | `#c9bfae` | Secondary text |
| `--cream-dim` | `#8a8170` | Tertiary / labels |
| `--line` | `rgba(212,168,67,0.18)` | Gold rule |
| `--line-soft` | `rgba(245,240,232,0.08)` | Subtle divider |

**Allergen pills:** G = `#e08a3a` (gluten), L = `#5b8ec9` (lactose), E = `#d9c14a` (egg), N = `#c84b2f` (nuts).

### Typography

Load from Google Fonts:
```
Playfair Display 400/500/600/700 + italic
Cormorant Garamond 400/500/600/700 + italic
Dancing Script 500/600/700
DM Sans 400/500/600/700
```

| Token | Stack | Usage |
|---|---|---|
| `--display` | Playfair Display, Cormorant Garamond, Georgia, serif | All headlines (h1, h2, h3, prices) |
| `--serif` | Cormorant Garamond, Playfair Display, Georgia, serif | Eyebrows, italic taglines, sub-text, body story copy |
| `--script` | Dancing Script, cursive | Brand "Má Lúm" wordmark + accent words inside headings (always gold) |
| `--sans` | DM Sans, system-ui | Nav, buttons, body, CTAs, labels |

**Type rules:**
- Headlines use 500 weight (never 700+ — too aggressive for the brand).
- Display headings use `letter-spacing: -0.01em` and `text-wrap: balance`.
- Body paragraphs use `text-wrap: pretty`.
- Eyebrows are 11–12px, `letter-spacing: 0.4–0.5em`, uppercase, in `--serif`, `--gold`.
- Italic serif is the "voice" — used for taglines and stage descriptions.

### Geometry

- `--maxw: 1280px`
- Radii: `--radius-s: 8px`, `--radius-m: 14px`, `--radius-l: 22px`, `--radius-xl: 32px`
- Card padding: 22–32px depending on hierarchy
- Section vertical rhythm: 140px top/bottom on desktop, 60–80px on mobile

### Shadows
- `--shadow-warm: 0 30px 80px -30px rgba(212,168,67,0.25), 0 8px 30px -10px rgba(0,0,0,0.7);` — for elevated dish cards
- `--shadow-card: 0 18px 40px -20px rgba(0,0,0,0.8);` — for base cards

### Texture
- A fixed `body::before` overlay paints a subtle dot-grain pattern at 0.6 opacity with `mix-blend-mode: overlay`. **Never remove this** — it's the "rice paper" feel.

---

## 3. Page Structure (top → bottom)

### 3.1 Navigation (sticky)

- `backdrop-filter: blur(12px)`, `background: rgba(13,10,6,0.78)`, `border-bottom: 1px solid var(--line-soft)`.
- **Left:** Logo, two lines:
  - Top: tiny `Bánh Mì` in eyebrow style (11px, gold-spaced)
  - Bottom: `Má` in display + `Lúm` in script — gold
- **Center:** Anchor links → Menu, About, Find us. Underline grows on hover.
- **Right:**
  - Language switch — pill containing 4 flag buttons (🇻🇳 🇨🇿 🇬🇧 🇺🇦). Active button gets `rgba(212,168,67,0.18)` background + gold outline.
  - Wolt order button — red pill with a small white dot indicator. `box-shadow: 0 8px 22px -10px rgba(200,75,47,0.6)`.
- **Mobile (≤ 980px):** Center links collapse to a hamburger; drawer slides down from below the nav with display-font links.

### 3.2 Hero (min-height: 100vh)

Triple-stacked radial gradients over `--bg`:
```
radial-gradient(1100px 700px at 50% 30%, rgba(212,168,67,0.10), transparent 65%),
radial-gradient(800px  500px at 80% 80%, rgba(200,75,47, 0.07), transparent 60%),
var(--bg)
```

- **Particles canvas** — full-section absolute canvas. ~60 sesame-seed particles, mostly gold (70%) with cream (30%) variant. Slow vertical drift (`vy: 0.05–0.30`), tiny horizontal jitter. Wraps at edges.
- **Decorative SVG frame** — ornate gold border around the content. Two nested rounded rectangles using a gold gradient (`<linearGradient id="gold">`), four corner lotus motifs, plus tiny top/bottom center lotus ornaments. Sits at `position: absolute; inset: 0` inside `.hero-frame`.
- **Content block** (centered, max-width 880px, padded 80px × 60px):
  - Eyebrow: `Sapa · Praha · Od 2018` — translated
  - H1: `Bánh Mì` (display) line break `Má Lúm` (script, gold) — `clamp(48px, 8vw, 104px)`, line-height 0.95
  - Italic serif tagline (translated)
  - Three small meta items separated by gold `✦` glyphs
  - **CTA:** Gold pill button "Zobrazit menu →" → smooth-scrolls to `#menu`
- **Scroll indicator** bottom-center — uppercase "Scroll" label + a thin 1px line that animates top→bottom on a 2s loop.

### 3.3 Product Hero — Bánh Mì Assembly (the wow moment)

A scroll-pinned section that converts scroll progress into an ingredient-assembly animation.

**Structure:**
```html
<section class="assembly">
  <div class="assembly-track">  <!-- height: 400vh -->
    <div class="assembly-sticky">  <!-- position: sticky; top: 0; height: 100vh -->
      <div class="assembly-canvas"></div>  <!-- left: ingredient stage -->
      <div class="assembly-text"></div>    <!-- right: copy + progress dots -->
    </div>
  </div>
</section>
```

**Eight ingredients** — all rendered as large emoji (no images):

| id | emoji | label key | base (x,y) | base rot | end (cx,cy) | end rot | label side |
|---|---|---|---|---|---|---|---|
| bread | 🥖 | bread | (0, 30) | -8° | (0, 0) | -6° | right (140px) |
| pate | 🫙 | pate | (-260, -150) | -22° | (0, -10) | -4° | left |
| meat | 🥩 | meat | (240, -130) | 18° | (-10, -8) | -2° | right |
| carrot | 🥕 | carrot | (-300, 60) | -12° | (30, -2) | 10° | left |
| cucumber | 🥒 | cucumber | (290, 80) | 22° | (-30, 4) | -4° | right |
| coriander | 🌿 | coriander | (50, -210) | -16° | (18, -16) | -12° | right |
| chilli | 🌶️ | chilli | (-90, -240) | 30° | (-20, -18) | 28° | left |
| sauce | 🥫 | sauce | (150, 200) | -20° | (24, 8) | 8° | right |

**Per-ingredient CSS** (composed via custom properties, single transform):
```css
transform:
  translate(-50%, -50%)
  translate(calc(var(--x) * (1 - var(--p)) + var(--cx) * var(--p)),
            calc(var(--y) * (1 - var(--p)) + var(--cy) * var(--p)))
  rotate(calc(var(--r) * (1 - var(--p)) + var(--rEnd) * var(--p)))
  scale(calc(var(--scale) * (1 - 0.15 * var(--p))));
filter:
  drop-shadow(0 12px 22px rgba(0,0,0,0.55))
  drop-shadow(0 0 calc(var(--glow) * 24px) rgba(212,168,67,0.6));
```

The single var driver — `--p` (0 → 1) — comes from scroll progress and is set by JS each frame.

**Scroll → progress mapping** (inside `updateAssembly()`):
```js
const total = rect.height - vh;
const raw = clamp(0..1, -rect.top / total);

let p;
if      (raw < 0.15) p = 0;
else if (raw < 0.75) p = (raw - 0.15) / 0.60;
else                 p = 1;
p = easeInOut(p);  // 2t² / (1 - (-2t+2)²/2)
```

**Stage text** (4 stages, switched by raw):
- `raw < 0.18` → Stage 0
- `< 0.45` → Stage 1
- `< 0.72` → Stage 2
- `≥ 0.72` → Stage 3

Stage titles come from `I18N[lang].assembly.stageTitle[0..3]`; bodies from `s0`, `s1`, `s2`, `s3`.

**Ingredient labels** — diagram-style annotation lines next to each scattered ingredient:
- Vietnamese name (display, gold, 16px)
- Local-language name (italic serif, 14px, cream-muted)
- 12px gold tick line connecting to the ingredient
- Labels fade out as `opacity: calc(1 - var(--p) * 2)` (gone by p=0.5)

**Sparkle pass** — when `raw` is between 0.68 and 0.92, a 220×60px gaussian-blurred white-gold horizontal streak sweeps across the assembled banh mi from left to right (`translateX -120px → +120px`), with peak opacity at the midpoint. Ingredients pick up a synced gold drop-shadow glow during the same window.

**Stage progress dots** — 4 horizontal pills next to the headline. Active dot is gold, 48px wide; inactive dots are 28px, `rgba(245,240,232,0.12)`.

**Final card** — appears when `raw ≥ 0.85`:
- Gold border + `rgba(212,168,67,0.06)` background
- Display name "Bánh Mì Đặc Biệt" + italic small "Naše speciálka" (translated)
- Display gold "99 Kč" right-aligned
- Soft `goldPulse` 3.5s animation once revealed

**Mobile:** Grid collapses to single column. Canvas shrinks to 52vh. Ingredient font-size drops from 92px → 56px (bread 140 → 90).

### 3.4 Menu

- **Section head:** centered eyebrow ("Objednat U Pultu") in bamboo divider rules, display H2 "Jídelní Lístek" with `Lístek` in script gold, italic sub.
- **Category tabs** — 4 tabs, horizontal, justified center on desktop / scrollable on mobile:
  - `🥖 Bagety` (`banhmi`) — default active
  - `☕ Nápoje` (`drinks`)
  - `🧋 Bubble Tea` (`bubble`)
  - `➕ Přílohy` (`extras`)
  - Active state: gold text + emoji desaturate off + gold underline `transform: scaleX(1)`
- **Menu grid** — 2 columns desktop, 1 column mobile, 22px gap.
- **Dish card** layout (3-column grid: icon | body | side):
  - **Icon** (left): 72px round, `radial-gradient(circle at 50% 35%, rgba(212,168,67,0.2), rgba(212,168,67,0.04) 70%)` background, 1px gold border, 36px emoji centered.
  - **Body** (middle): display name (20px), italic serif Vietnamese name (13px, dim) — always shown when not in Vietnamese — short description (13.5px, cream-muted, max 2 lines clamped), allergen pills row.
  - **Side** (right): optional "Special" tag (italic gold uppercase) + price in gold display (22px).
- **Hover:** card lifts `translateY(-4px)`, border becomes `rgba(212,168,67,0.45)`, `--shadow-warm` applied. Icon grows `scale(1.05)` with brighter radial. Inner glow pseudo-element fades in.
- **Allergen pill** — 22px round chip with the letter (`G`/`L`/`E`/`N`), background-colored. Always visible on the card.
- **Mobile:** Card collapses to icon | body, with price/tag moving to a new bottom row.

**Menu data** — full table:

| id | cat | emoji | price | allergens | special | vegan |
|---|---|---|---|---|---|---|
| 1 | banhmi | 🥖 | 89 | G |  |  |
| 2 | banhmi | 🍗 | 89 | G |  |  |
| 3 | banhmi | 🥩 | 95 | G |  |  |
| 4 | banhmi | ✨ | 99 | G, E | ✓ |  |
| 5 | banhmi | 🍳 | 75 | G, E |  |  |
| 6 | banhmi | 🌱 | 79 | G |  | ✓ |
| 7 | drinks | ☕ | 65 | L |  |  |
| 8 | drinks | 🫖 | 45 |  |  |  |
| 9 | drinks | 🍋 | 55 |  |  |  |
| 10 | bubble | 🧋 | 85 | L |  |  |
| 11 | bubble | 🥭 | 79 |  |  |  |
| 12 | extras | 🫙 | 15 | G, L |  |  |
| 13 | extras | 🥬 | 10 |  |  |  |
| 14 | extras | 🌶️ | 10 |  |  |  |

Names, descriptions, and ingredient pills are translated in all 4 languages — see `data.js` `MENU` array.

### 3.5 Dish Modal

Triggered on dish-card click. Centered card (max-width 520px) on a `rgba(8,6,3,0.78)` + `backdrop-filter: blur(10px)` backdrop. Scales `0.92 → 1` over 0.35s on open. Body scroll is locked.

**Anatomy** (top to bottom):
1. **Close button** — top-right 36px round, ✕, subtle hover lift.
2. **Icon header** — 140px tall, dish emoji at 88px, sits over a `radial-gradient(ellipse at 50% 80%, rgba(212,168,67,0.22), transparent 70%)`. Animates with `bobIn` (translateY 20px → -6px → 0, opacity 0 → 1, scale 0.6 → 1.05 → 1) over 0.6s.
3. **Dish name** — display, 32px, centered. Below: italic serif Vietnamese name, dim.
4. **Photo carousel** — 16:10 aspect, 3 placeholder gradient slides (each a different radial — saddle brown, amber, dark red), dot navigation centered at bottom (active dot is a 18px gold pill). Swipeable on touch (40px threshold).
5. **Price** — centered display gold, 38px.
6. **Description** — italic serif, 16px, centered, cream-muted.
7. **Ingredients section** — small uppercase gold eyebrow label → pill row (`ingredient-pill`s: 12px text, cream-muted, on `rgba(245,240,232,0.05)` background with thin border).
8. **Allergens section** — colored badge row using the allergen color tokens. Each badge: `G · Lepek` style, semantic background per letter.
9. **CTA** — full-width red Wolt button at bottom, "Objednat přes Wolt →", 14px sans uppercase.

**Close behaviors:** ✕ button, backdrop click, Escape key. On mobile (≤ 600px), modal becomes full-screen edge-to-edge, no border radius.

### 3.6 About

Two-column grid (left 1fr, right 1.1fr, 80px gap).

- **Left — Lantern illustration** (SVG, 240×380):
  - Top cord + brass cap → ellipse body filled with vertical gradient (`#e8c66a → #d4651f → #8b2a14`) overlaid with a radial glow (`#fde7a8` center → transparent).
  - 6 curved vertical ribs at low opacity, 3 horizontal hoops, calligraphy strokes at center suggesting a Chinese character.
  - Bottom cap + 5 red `#c84b2f` tassel strands.
  - **Animations:** Soft pulsing aura behind it (`lanternGlow` 4s) + a 7s `lanternSway` rotation ±1.2° from top-center pivot. Gentle scroll parallax (`translate: 0 var(--parallax-y)`) layered on top.
- **Right — Story column:**
  - Bamboo-divider gold eyebrow "Náš Příběh"
  - H2 "Máma s láskyplnou péčí." — `láskyplnou péčí` in script gold
  - 18px italic serif story paragraph (translated, ~3 sentences about family recipe + SAPA)
  - **3 stat cards** (1fr × 3 grid, 18px gap):
    - `1,000+ bánh mì / měsíc` — display gold number animated count-up
    - `4.8★ hodnocení`
    - `❤ Rodinný recept`
    - Each card: 22px padded, 1px gold border, `rgba(212,168,67,0.04)` background.

**Stat counter** — animates from 0 to target with `easeOutCubic` over 1400ms once `.stats` is in view. Locale-formatted (e.g. `1 000` in Czech).

### 3.7 Find Us

Section head pattern (eyebrow + balanced H2 with script accent + italic sub).

- **Info card** (left) — 38px padded rounded card with 4 stacked rows separated by faint dividers. Each row: 44px round gold icon | small uppercase italic label | display 18px value. Rows are:
  - 📍 Address — Libušská 319/126, Praha-Libuš · SAPA
  - 📞 Phone — `+420 775 464 124` (tel link)
  - 🕒 Hours — `Po – Ne · 9:00 – 18:00`
  - 📧 Online order — wolt.com link
- **Map** (right) — embedded iframe (use Google Maps once an API key is provided; OSM fallback is fine). Apply `filter: invert(0.9) hue-rotate(180deg) saturate(0.6) brightness(0.95)` to dark-tint the map. Pin overlay card bottom-left: "◉ SAPA · Libušská 319/126". Hover slightly zooms the iframe (`scale(1.04)`).

**Social hub** (replaces old QR row) — asymmetric 3-column × 2-row editorial grid:
- **Column 1 (spans 2 rows) — Instagram hero card**
  - Gold-tinted card
  - Header: 52px line icon + "INSTAGRAM" tiny kicker
  - Italic display title: `@banhmimalum.praha`
  - Italic meta: "Atmosféra dne"
  - **Mini collage** — 4 squares (`🥖 🍳 🌿 ☕` on amber/red/green radials) with hover tilt
  - Foot: animated "Sledovat příběh →" CTA
- **Column 2–3, Row 1:** Menu card / Wolt card (accent red variant)
- **Column 2–3, Row 2:** Google reviews (4.8/5 ★ in gold) / Facebook
- All cards share: gold corner notches (top-left + bottom-right), warm aura on hover, one-pass diagonal shimmer (`shimmerPass` 1.1s), `translateY(-6px)` lift, gold-rim inset shadow.
- The Wolt card uses an `.accent` modifier swapping gold for terracotta accents.

### 3.8 Footer

- 3-column desktop grid (1.4 | 1 | 1):
  - Logo + italic tagline (max-width 320px)
  - "Procházet" list — Menu / About / Find us
  - "Kontakt" list — Instagram handle, Wolt, phone
- Decorative lotus pattern in SVG, 200×200 tile, 0.5 opacity, behind content.
- Bottom row: copyright left / italic "Vyrobeno s ❤ od Moon Group" right.
- Footer links have animated underline-grow on hover.

---

## 4. Internationalization

4 languages — VI / CS / EN / UK. **Default: CS**. Stored in `localStorage["bml-lang"]`.

- All static UI text uses `data-i18n="path.to.key"` attributes — JS resolves via a `t()` helper that walks `I18N[lang]` by dotted path.
- Menu items and ingredient names are stored as `{ vi, cs, en, uk }` objects on each menu record.
- Vietnamese ingredient name is **always** shown small below the local-language name (except when the local lang IS Vietnamese, in which case it's omitted).
- When switching language: `applyI18n()` re-walks DOM, re-renders menu, re-syncs the assembly-section step text, and re-renders any open modal.
- The language switcher uses `aria-pressed` for the active state and 4 flag emoji buttons.

Locale-aware number formatting for stat counters: `cs-CZ`, `vi-VN`, `uk-UA`, `en-US`.

---

## 5. Motion System

Designed to feel like a slow cinematic reveal, not a JS framework.

### Easing & timing
- Primary easing: `cubic-bezier(0.22, 0.61, 0.36, 1)` — a slow-out luxury curve.
- Reveal durations: 0.85s (cards) → 1.0s (small reveals) → 1.2–1.4s (scale reveals).
- Stagger step: 80ms between siblings (max 10).
- Hover transitions: 0.25–0.5s.
- All animation respects `@media (prefers-reduced-motion: reduce)`.

### Mechanics
- **`.reveal`** — opacity 0 + translateY(28px) → 0. Applied to section eyebrows, headings, paragraphs.
- **`.reveal-scale`** — opacity 0 + scale(0.96) → 1. Applied to imagery / map / lantern / assembly canvas.
- **`.stagger`** — adds the same fade-up to direct children with nth-child delays (0, 80, 160, … 680ms).
- **`.bamboo-divider`** — `::before` and `::after` rule lines scale from 0 to 1 from the inside out (1.3s + 0.2s delay).
- Each `.reveal` accepts a `--reveal-delay: <ms>` for fine adjustments.

A single IntersectionObserver (`threshold: 0.12, rootMargin: "0px 0px -6% 0px"`) toggles `.in-view` once and unobserves. New DOM (menu card re-render) gets re-observed via `observeNew()`.

### Hero entry (autoplay on load, no observer)
- `nav` slides down from -100% over 0.85s.
- `frame-svg` fades + scales from 0.98 (1.6s, 100ms delay).
- Hero content cascade: eyebrow (450ms delay) → title stack 1 (600ms) → title stack 2 (850ms) → tagline (1100ms) → meta (1300ms) → CTA (1450ms) → scroll-indicator (1800ms). All using `heroFadeUp` (translateY 22px → 0, opacity 0 → 1) over 1.1s.

### Parallax
- Hero frame: `transform: translateY(scrollY * 0.08)` — extremely gentle.
- Lantern: vertical center-relative offset × 0.04, applied as `translate: 0 var(--parallax-y)` so it composes on top of the sway keyframe.

### Microinteractions
- Buttons: `translateY(-1px)` + warmer shadow on hover.
- CTA gets a one-pass diagonal sheen (skewed gradient, 0.9s).
- Tab underline: `scaleX(0) → 1`, transform-origin centered.
- Nav links: underline grows from right to left (`right: 100% → 0`).
- Footer links: same underline animation, left to right.
- Dish cards: lift + soft inner radial glow (pseudo-element with opacity 0 → 1).
- Map iframe: hover `scale(1.04)` over 1.8s.
- Social cards: lift + aura + shimmer + corner-notch grow + arrow translateX.
- Final assembly card: `goldPulse` (box-shadow oscillates over 3.5s).

### Hard rules
- No bouncing, spinning, neon flashes, aggressive movement, or jitter.
- No scroll-jacking. Scroll always feels native — only the assembly section uses a pinned sticky area, and only to drive a CSS variable (not to hijack scroll).
- Don't `transition: all` — name specific properties (`opacity, transform, filter, box-shadow`).
- Don't animate `background`, `width`, `height`, or `top/left` — use `transform`, `opacity`, or CSS custom properties driving transforms.
- Particle canvas runs on `requestAnimationFrame` continuously but is paused under reduced-motion.

---

## 6. Responsive Breakpoints

Single mobile breakpoint at **`@media (max-width: 980px)`** plus a small phone refinement at **`@media (max-width: 600px)`**.

### At ≤ 980px
- Nav center links collapse → hamburger + slide-down drawer.
- Hero padding tightens; frame shrinks.
- Assembly section becomes a single column; canvas height drops to 52vh; ingredient emoji shrink ~38%.
- Menu grid → 1 column; tabs become horizontally scrollable with hidden scrollbar.
- About grid → single column, lantern centered above story.
- Stats → vertical stack.
- Find grid → single column.
- Social hub: 2 columns, Instagram hero spans both columns at top, then the 4 others as a 2×2.
- Footer → centered single column.

### At ≤ 600px
- Modal becomes full-screen (no border radius, 100vh).
- Dish card collapses; price/tag move to a row below the icon+body.
- Hero meta items get tighter separators.
- Social hub → single column.

### Touch targets
All interactive elements ≥ 44px tap height on mobile.

---

## 7. Accessibility

- Semantic landmarks: `<nav>`, `<header class="hero">`, `<section>`, `<footer>`.
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-hidden` toggled, focus trap not implemented (consider adding for production).
- Language switcher: each button has `aria-label` (full language name) and `aria-pressed`.
- Tabs: `role="tablist"` / `role="tab"` / `aria-selected`.
- All decorative SVG: `aria-hidden="true"`.
- Particle canvas: `aria-hidden="true"`.
- Color contrast: cream `#f5f0e8` on `#0d0a06` is 16.4:1 (AAA). Cream-muted on bg is 8.9:1 (AAA). Gold `#d4a843` on bg is 7.6:1 (AAA).
- Focus rings: rely on browser default — **do not remove**. (Consider adding a custom `:focus-visible` gold ring in production if removing default.)
- All animation paths have a `prefers-reduced-motion: reduce` escape valve that snaps elements to their final state.

---

## 8. Technical Constraints

- **Stack:** Vanilla HTML + CSS + JS. No React, no build step. Fonts via Google Fonts CDN.
- **Files:**
  - `Banh Mi Ma Lum.html` — markup
  - `styles.css` — all styles, single file, ~1200 lines
  - `data.js` — `window.I18N` translations + `window.MENU` array
  - `app.js` — DOM logic, observers, scroll listener, particles, modal, language switching
- **Performance:**
  - Particles capped at ~60.
  - Scroll listener is rAF-throttled (`ticking` flag) with `passive: true`.
  - IntersectionObserver instead of scroll-watching for reveals; unobserves after firing.
  - Transforms drive every animation — no layout thrash.
  - DPR capped at 2 for the particle canvas.
- **External assets:** Only Google Fonts. No image files — every visual is SVG, emoji, or CSS gradient (deliberately, so the project ships as 1 HTML + 3 small text files).

---

## 9. Build Notes / Open TODOs

- **Real Google Maps embed** — currently an OpenStreetMap iframe fallback. Replace `src` once an API key is configured.
- **Real Instagram photos** — the social hub Instagram tile uses 4 emoji-on-gradient placeholders. Swap to real image thumbnails.
- **Real Wolt order link** — all instances point to `https://wolt.com`. Update to the actual venue URL.
- **Hero photography** — current hero is pure type + ornament. A subtle full-bleed dark photograph of a banh mi (mostly out-of-focus, with the type centered over a vignette) would deepen the "expensive restaurant" feel — leave the option open via a `background-image` on `.hero`.
- **Speaker notes / structured data** — add `application/ld+json` for `Restaurant` schema (address, hours, menu) for SEO.
- **Open Graph / favicon** — add a gold-on-black favicon + OG card (could reuse the lantern SVG).
- **Privacy** — the `tel:` link and `target="_blank"` external links should be reviewed against Czech cookie / privacy expectations if analytics gets added later.

---

## 10. File Map for Implementation

```
/
├── Banh Mi Ma Lum.html      ← markup, links Google Fonts, styles.css, data.js, app.js
├── styles.css               ← all styles (tokens at top, then sections in order)
├── data.js                  ← window.I18N (4 langs) + window.MENU (14 items)
└── app.js                   ← boot + observers + scroll + assembly + modal + i18n
```

JS load order **matters**: `data.js` must execute before `app.js` (app.js reads `window.I18N` / `window.MENU` at DOMContentLoaded).
