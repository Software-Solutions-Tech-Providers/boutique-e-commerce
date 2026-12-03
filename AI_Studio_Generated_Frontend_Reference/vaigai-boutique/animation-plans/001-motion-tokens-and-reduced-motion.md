# 001 — Define shared motion tokens, press/hover utilities, and reduced-motion collapse

- **Status**: DONE
- **Commit**: f0904aa
- **Severity**: HIGH
- **Category**: Cohesion & tokens / Easing & duration / Accessibility
- **Estimated scope**: 1 file (`src/index.css`)

## Problem

`src/index.css` defines no easing or duration custom properties, forces every product and reel thumbnail through a sluggish 1-second hover zoom (`src/index.css:134-140`) that triggers sticky hover states on touch screens, and collapses `prefers-reduced-motion: reduce` (`src/index.css:151-160`) to `0.01ms !important` across all elements, eliminating helpful opacity feedback:

```css
/* src/index.css:134-160 — current */
.pimg-zoom {
  transition: transform 1s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.group:hover .pimg-zoom {
  transform: scale(1.045);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  .pimg-zoom,
  * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

## Target

Define shared tokens in `:root`:

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
--dur-fast: 140ms;
--dur-ui: 220ms;
--dur-panel: 340ms;
--dur-exit: 220ms;
```

Gate `.pimg-zoom` and `.hover-lift` behind `@media (hover: hover) and (pointer: fine)` with `420ms var(--ease-out)`. Add reusable `.press-tactile` (`transform: scale(0.97)` on `:active`, `transition: transform var(--dur-fast) var(--ease-out)`) and keyframe pairs for backdrops, drawers, bottom sheets, search drop, centered modals, mega-menu, and carousel slide copy.

Under `@media (prefers-reduced-motion: reduce)`:
- Keep `opacity` transitions at `160ms ease` (`--dur-panel: 160ms`, `--dur-exit: 140ms`).
- Remap movement keyframes (`drawer`, `sheet`, `modal`, `search`, `mega`, `hero`) to pure opacity `vb-fade-in` / `vb-fade-out` (`transform: none`) and disable `.pimg-zoom` / `.press-tactile` scaling.

## Repo conventions to follow

- Design tokens live in `:root` in `src/index.css:3-35` using `--<token>` kebab-case naming.

## Steps

1. Add `--ease-out`, `--ease-in-out`, `--ease-drawer`, `--dur-fast`, `--dur-ui`, `--dur-panel`, and `--dur-exit` inside `:root` in `src/index.css`.
2. Update `.pimg-zoom` and add `.hover-scale-sm`, `.press-tactile`, and overlay/modal/menu/hero keyframe utilities in `src/index.css`.
3. Replace the blanket `0.01ms !important` rule in `@media (prefers-reduced-motion: reduce)` with movement-collapsing `vb-fade-in` / `vb-fade-out` overrides that preserve opacity feedback.

## Boundaries

- Do NOT modify `src/App.tsx`, `src/data/*`, or `src/components/dev/*`.
- Do NOT alter existing color, typography, or layout tokens in `src/index.css`.

## Verification

- **Mechanical**: `npm run build` and `npm run lint` exit 0.
- **Feel check**:
  - Hovering a `ProductCard` image smoothly settles in ~420ms without feeling sluggish; tapping on mobile (`390x844` touch emulation) does not leave the image zoomed.
  - Toggling `prefers-reduced-motion: reduce` in DevTools Rendering panel drops all slide/scale movement while retaining gentle ~160ms opacity fades.
- **Done when**: Tokens and keyframes compile cleanly and all overlay/layout/catalog components consume the shared custom properties.
