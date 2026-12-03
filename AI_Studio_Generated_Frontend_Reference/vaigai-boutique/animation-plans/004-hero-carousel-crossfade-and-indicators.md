# 004 — Fix HeroCarousel image crossfade, copy entrance, and pill indicator jitter

- **Status**: DONE
- **Commit**: f0904aa
- **Severity**: HIGH
- **Category**: Performance / Missed opportunity
- **Estimated scope**: 1 file (`src/components/home/HeroCarousel.tsx`)

## Problem

`src/components/home/HeroCarousel.tsx:61-67` mounts a single `<img>` and swaps its `src` attribute, causing an abrupt cut/flash rather than a crossfade; lines 79-111 teleport text content instantaneously; lines 123-127 use `transition-all` to animate `width` (`w-2` -> `w-7`) on pagination pills:

```tsx
/* src/components/home/HeroCarousel.tsx:61-67,123-127 — current */
<img src={slide.image} alt={slide.headline} className="... transition-opacity duration-700 ..." />
...
className={`h-2 rounded-full transition-all ${idx === active ? 'w-7 bg-[var(--gold)]' : 'w-2 bg-white/85 hover:bg-white'}`}
```

## Target

- Render all `HERO_SLIDES` images stacked via `absolute inset-0` and transition `opacity` (`500ms var(--ease-out)`) so slides crossfade seamlessly with zero blank frame.
- Key the text overlay wrapper on `slide.id` with a subtle editorial copy entrance (`opacity: 0; translateY(8px)` -> `1`, `320ms var(--ease-out)`), keeping the container unified (`one entrance per container`, no slow sequential text queue).
- Replace `transition-all` on pagination pills with explicit `transition-[width,background-color] duration-[260ms] ease-[var(--ease-out)]` (and stable fixed-height hit target `h-6 px-0.5 flex items-center`) or scale-based indicator without horizontal center jitter. Actually, using fixed `w-7` slots or `transition-[width,background-color]` inside a centered container where total width is constant (`w-7` active + `w-2` inactive = constant sum across slides) guarantees zero pill position jitter!
- Pause auto-advance when `prefers-reduced-motion: reduce` matches or on pointer hover/focus-within so users reading copy aren't interrupted.

## Repo conventions to follow

- Uses `--ease-out`, `--wine`, `--gold`, and `vb-hero-copy-in` keyframe in `src/index.css`.

## Steps

1. Stack all slide images in `HeroCarousel.tsx` with `opacity-100` vs `opacity-0 pointer-events-none` and `transition-opacity duration-500 ease-[var(--ease-out)]`.
2. Key the slide text block on `slide.id` with `.vb-hero-copy` entrance animation and add `:active` press feedback on the CTA link.
3. Replace `transition-all` on pagination indicators with explicit `transition-[width,background-color]` and constant-sum pill geometry so non-active pills never jitter horizontally.

## Boundaries

- Do NOT edit `src/data/*` or `src/pages/HomePage.tsx`.
- Keep all slide copy, alignment (`center` / `right`), and `aria-roledescription="carousel"` attributes intact.

## Verification

- **Mechanical**: `npm run build` and `npm run lint` exit 0.
- **Feel check**: Switch between Slide 1 and Slide 2 repeatedly; verify smooth photographic crossfade without flicker, unified text entrance, and zero horizontal jump on pagination dots.
- **Done when**: Slide switching and auto-advance feel editorial and jitter-free.
