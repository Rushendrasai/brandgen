# Design Brief

## Direction

BrandGen — Premium SaaS productivity tool for rapid business name generation with clean, professional aesthetic and bold violet accent energy.

## Tone

Clean, confident, and fast. Modern professional with generous whitespace and intentional hierarchy — disciplined but energetic, not minimalist.

## Differentiation

Violet-600 primary (not blue safety), sharp card interactions with lift-on-hover effect, and staggered entrance animations that make name generation feel "alive."

## Color Palette

| Token         | OKLCH              | Role                              |
| ------------- | ------------------ | --------------------------------- |
| background    | 0.98 0.008 280     | Light slate-50 background         |
| foreground    | 0.18 0.012 280     | Dark slate text                   |
| card          | 1.0 0 0            | Pure white card surfaces          |
| primary       | 0.50 0.19 290      | Violet-600 CTA & accents          |
| accent        | 0.50 0.19 290      | Same as primary (violets only)    |
| muted         | 0.95 0.008 280     | Light slate borders & dividers    |
| destructive   | 0.55 0.22 25       | Red for remove/delete actions     |

## Typography

- Display: Plus Jakarta Sans — headlines, hero section, card names
- Body: Plus Jakarta Sans — labels, buttons, UI text
- Mono: JetBrains Mono — future code snippets if added
- Scale: hero `text-5xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Subtle shadows create surface hierarchy: cards at base level with `shadow-card`, lift to `shadow-card-hover` on interaction, and `shadow-lifted` for modals/overlays. No glow effects — all shadows use neutral opacity.

## Structural Zones

| Zone    | Background              | Border        | Notes                                          |
| ------- | ----------------------- | ------------- | ---------------------------------------------- |
| Header  | White card background   | Bottom border | Sticky, violet badge logo, saved names count   |
| Ad Top  | Transparent container   | —             | 960x200px external image with link redirect    |
| Content | Slate-50 background     | —             | Grid of white name cards, centered max-width   |
| Ad Bot  | Transparent container   | —             | 960x200px external image with link redirect    |
| Footer  | Slate-900 dark bg       | Top border    | Sticky, white text, menu links                 |

## Spacing & Rhythm

Generous gaps between sections (2–3rem), tight grouping within cards (0.75–1rem), and balanced padding (1.5–2rem horizontal). Hero section centered with max-width. Ad containers centered at 960px width. Micro-spacing uses 0.5rem increments.

## Component Patterns

- Buttons: violet-600 bg, rounded-xl, white text, scale-95 on active, hover:bg-violet-700
- Cards: white bg, rounded-2xl, `shadow-card` baseline, hover lifts to `shadow-card-hover` and border brightens to muted
- Heart icons: slate-300 default, scale-110 on hover, red-500 when favorited with smooth transition

## Motion

- Entrance: Staggered card cascade (100ms delay per card) using Framer Motion, fade-in + slide-up
- Hover: Immediate scale lift (1.02x), shadow expansion, border color transition to muted-600
- Copy feedback: Toast notification slide-in from bottom-right, auto-dismiss after 2s

## Constraints

- No full-page gradients — keep backgrounds flat
- No bouncy or playful animations — timing is professional (0.3s standard transition)
- Violet accent used sparingly: buttons, badges, links, active states only
- Advertisement banners remain undecorated (image-only, external URLs)

## Signature Detail

Violet cards against slate backgrounds create a signature color contrast that is instantly recognizable and distinctly different from the industry-standard blue tech aesthetic, positioning BrandGen as a premium, confident tool.


