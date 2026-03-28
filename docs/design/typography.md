# Typography

## Why it looks like this

This is an editorial portfolio for an interior design studio. The typography is not optimized for fast information scanning  - it's optimized for mood and pacing. The target audience is a homeowner browsing portfolios, probably on a weekend, deciding which designer "gets" them.

- **Thin weights** (IvyPresto at 100) signal luxury and refinement, mirroring the client's own design sensibility. Bold sans-serif would say "here's your information"; thin serif says "slow down, take this in."
- **Reduced contrast** (`text-white/70`, `var(--deflo-text-secondary)`) creates a calm, sophisticated reading experience. The hierarchy comes from size, spacing, and weight  - not from high-contrast color jumps.
- **Generous letter-spacing** on labels and captions (`tracking-[0.2em]`) is a print-design convention that signals editorial quality. It makes small text feel deliberate rather than squeezed.
- **Large whitespace** between sections lets photography breathe and prevents the page from feeling like a content dump.

The overall effect should be closer to walking through a well-designed room than reading a technical document. If it feels "hard to read" to a developer, that's by design  - it's reading at the pace the audience expects.

## Typefaces

Loaded via Adobe Typekit kit `eej3ikh` (client's Adobe Fonts subscription required). The kit is domain-locked  - any new domains (including `localhost`) must be added in the client's Adobe Fonts dashboard.

| Typeface | CSS class | Role | Available weights |
|---|---|---|---|
| IvyPresto Display | `font-display` | Headings, hero text, blockquotes | 100 (thin), 700 (bold) |
| Ivyora Display | `font-nav` | Nav labels, captions, body copy | 300 (light), 400 (regular), 700 (bold) + italics |

Fallbacks: `serif` for IvyPresto, `sans-serif` for Ivyora.

## Weight rules

IvyPresto Display only ships weights 100 and 700. CSS font matching means any weight between 100–700 resolves to one of these two. All IvyPresto headings must use an explicit weight class:

- `font-thin` (weight 100)  - the default for all headings, hero text, blockquotes
- `font-bold` (weight 700)  - reserved for emphasis, not currently used

Never leave an IvyPresto element at the implicit `font-normal` (400)  - it will resolve to 100 via CSS matching, which works but is not intentional.

## Type scale (established patterns)

### Headings (IvyPresto Display, `font-display font-thin`)

| Element | Classes |
|---|---|
| Hero h1 (landing) | `text-5xl md:text-7xl lg:text-8xl leading-[1.05]` |
| Hero h1 (subpages) | `text-5xl md:text-6xl lg:text-7xl` |
| Section h2 | `text-4xl md:text-5xl leading-[1.1]` |
| Contact h2 | `text-5xl md:text-6xl leading-[1.05]` |
| Blockquote (large) | `text-3xl md:text-4xl lg:text-5xl leading-snug` |
| Blockquote (inline) | `text-xl md:text-2xl leading-relaxed` |

### Body & labels (Ivyora Display, `font-nav`)

| Element | Classes |
|---|---|
| Body paragraph | `text-[15px] font-light leading-relaxed` |
| Section caption | `text-[11px] uppercase tracking-[0.2em]` |
| Hero subtitle | `text-[12px] uppercase tracking-[0.25em]` |
| Project card title | `text-[13px] font-normal uppercase tracking-[0.15em]` |
| Nav link | `text-[11px] uppercase tracking-[0.2em]` |
| Footer link | `text-[10px] uppercase tracking-[0.15em]` |

### Color tokens for text

| Token | Usage |
|---|---|
| `var(--foreground)` | Primary text, headings on light backgrounds |
| `var(--deflo-text-secondary)` | Body copy |
| `var(--deflo-text-caption)` | Section captions, meta labels |
| `var(--deflo-primary)` | Active nav links, role labels |
| `text-white` / `text-white/XX` | Text on dark/image backgrounds |
