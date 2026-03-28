# Layout Patterns

## Page structure

All pages follow: `DefloNavbar` > `<main>` > content sections > `DefloContactSection` (includes footer).

### Hero variants

| Page type | Pattern | Key classes |
|---|---|---|
| Landing | Full-bleed video, text centered vertically | `min-h-screen justify-center` |
| Subpage (Our Team) | Full-bleed image, text bottom-anchored | `min-h-[70vh] justify-end pb-20` |
| Content page (Blog) | No hero image, solid navbar, text-only header | `pt-32 md:pt-40` below fixed nav |

**Why subpage heroes are bottom-anchored:** Differentiates subpages from the landing page. The text acts as a caption for the image rather than competing with it  - an editorial convention from magazine section openers. Centering would make every page feel like a landing page, diluting the hierarchy.

### Navbar

Fixed position, transitions between transparent (over hero images) and solid (scrolled or pages without dark heroes). Two logo variants swap via opacity transition. `solid` prop forces solid mode from the start for pages without dark hero backgrounds.

## Section spacing

Standard vertical padding: `py-24 md:py-32` (96px / 128px). This is consistent across all content sections.

Content container: `mx-auto max-w-[1200px] px-6 md:px-10`.

## Two-column layouts

Used for: team bios (Our Team), intro section (Landing), contact form.

Grid: `lg:grid-cols-[1fr_1fr]` with `gap-12 lg:gap-20`.

Text columns use `items-center` on the grid to vertically center against taller image columns. The whitespace below shorter text columns is intentional  - editorial convention for giving photography visual weight.

## Image treatment

- **Hero images:** `absolute inset-0 h-full w-full object-cover` with dark overlay (`bg-black/30`)
- **Portrait photos:** `aspect-[3/4]` (team bios)
- **Landscape photos:** `aspect-[4/3]` (blog featured), `aspect-[3/2]` (blog grid)
- **Project cards:** `aspect-[3/4] md:aspect-[4/5]`
- **Full-bleed breaks:** `h-[60vh] md:h-[70vh]` with parallax

### Parallax

`ParallaxImage` component applies `scale(1.3)` with scroll-based `translateY`. The containing section background should match the adjacent section to prevent scroll gaps (e.g., `bg-[var(--deflo-primary)]` when above the contact section).

## Background alternation

Sections alternate backgrounds to create visual rhythm:
- `bg-[var(--background)]`  - default (warm white)
- `bg-[var(--deflo-cream)]`  - featured/portfolio sections
- `bg-[var(--deflo-primary)]`  - dark accent sections (pull quotes, contact)
- `bg-[var(--deflo-primary-dark)]`  - footer
