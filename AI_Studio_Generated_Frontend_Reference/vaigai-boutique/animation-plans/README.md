# Vaigai Boutique — Motion Audit & Choreography Plans

Audited at commit `f0904aa` against `improve-animations` (`AUDIT.md`) and `choreograph` (`SKILL.md`).

## Recon Summary

- **Stack**: React 19.3, React Router 7.18, Vite 8.4, Tailwind CSS v4 (`@tailwindcss/vite`). Pure CSS transitions/keyframes (zero external motion libraries).
- **Personality**: Luxury South Indian heritage textile & bridal boutique — warm, editorial, tactile, deliberate; crisp on functional controls, unhurried on lookbook imagery without feeling sluggish.
- **Frequency Tiers**:
  - **High (tens–100+ / day)**: `ProductCard`, `SiteHeader` nav & mega-menu, `WatchAndBuyStrip`, `WhatsAppFab`.
  - **Occasional**: `CartDrawer`, `SearchOverlay`, `MobileNavDrawer`, `MobileFilterSheet`, `ReelPlayerModal`, `SizeGuideModal`, `ToastViewport`, `HeroCarousel`.

## Vetted Audit Findings (Prioritized by Leverage)

| # | Severity | Category | Location | Finding | Fix summary |
| --- | --- | --- | --- | --- | --- |
| 1 | HIGH | Cohesion, Easing & Accessibility | `src/index.css:134-160` | No shared easing/duration tokens; `.pimg-zoom` uses sluggish `1s` hover zoom ungated on touch; `prefers-reduced-motion` nukes all transitions to `0.01ms` instead of dropping movement and keeping opacity fades. | Add `--ease-out`, `--ease-in-out`, `--ease-drawer`, `--dur-*` tokens; tighten `.pimg-zoom` to `420ms var(--ease-out)` inside `@media (hover: hover) and (pointer: fine)`; collapse movement to `fade` opacity under reduced motion. |
| 2 | HIGH | Missed Opportunity & Physicality | `CartDrawer.tsx:47`, `MobileNavDrawer.tsx:29`, `MobileFilterSheet.tsx:26`, `SearchOverlay.tsx:10`, `SizeGuideModal.tsx:18`, `ReelPlayerModal.tsx:28` | All drawers, bottom sheets, search overlay, and centered modals return `null` immediately on close and pop in with zero motion; CartDrawer progress bar animates `width` via `transition-all`. | Add interruptible two-phase open/closing presence with `pointer-events-none` on exit; coordinate backdrop fade + single container motion (`--ease-drawer` slide for drawers/sheets, `scale(0.95)->1` for modals); animate cart progress with `scaleX`. |
| 3 | HIGH | Interruptibility & Physicality | `ToastViewport.tsx:5-34` | Toasts pop in/out with zero entrance/exit motion and cannot interrupt smoothly when stacked or dismissed. | Track mounted/exiting toasts locally and transition `opacity` + `transform` (`translateY(12px) scale(0.96)` -> `0`) at `400ms ease` with `pointer-events-none` on exit. |
| 4 | HIGH | Performance & Crossfade | `HeroCarousel.tsx:61-130` | Single `<img>` swaps `src` in place causing a flash instead of crossfading; text teleports; pagination pills use `transition-all` animating layout `width`. | Render stacked slides for true opacity crossfade (`500ms var(--ease-out)`), fade/rise text copy cleanly, and replace `transition-all` pill width jitter with fixed-slot or smooth compositor-friendly pill indicator (`transition: width 260ms var(--ease-out), background-color 200ms ease`). |
| 5 | MEDIUM | Performance, Hover & Origin | `ProductCard.tsx:59,101`, `SiteHeader.tsx:163-234`, `WhatsAppFab.tsx:29`, `WatchAndBuyStrip.tsx:49` | `transition-all` on wishlist button and WhatsApp FAB; no `:active` press feedback (`scale(0.97)`); ungated hover scales on touch; desktop mega-menu pops in with no `top center` origin or motion. | Replace `transition-all` with explicit `transform`/`color`/`background-color` properties; gate hover scales behind `@media (hover: hover) and (pointer: fine)`; add `140ms var(--ease-out)` `:active` press feedback; animate mega-menu from `top center` (`180ms var(--ease-out)`). |

## Out-of-Scope Observations (Left Untouched Per File Ownership)

- `src/components/catalog/FilterSidebar.tsx:107`: Color swatches use ungated `hover:scale-110`.
- `src/pages/ProductDetailPage.tsx:175,425`: Mobile gallery dots use `transition-all`; accordion chevron lacks `--ease-out`.
- `src/components/layout/AnnouncementBar.tsx:20`: Announcement text swaps every 4.2s without a crossfade.

## Plans & Execution Order

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | [001-motion-tokens-and-reduced-motion.md](001-motion-tokens-and-reduced-motion.md) | HIGH | DONE |
| 002 | [002-overlay-drawer-modal-choreography.md](002-overlay-drawer-modal-choreography.md) | HIGH | DONE |
| 003 | [003-toast-viewport-interruptible-transitions.md](003-toast-viewport-interruptible-transitions.md) | HIGH | DONE |
| 004 | [004-hero-carousel-crossfade-and-indicators.md](004-hero-carousel-crossfade-and-indicators.md) | HIGH | DONE |
| 005 | [005-tactile-hover-press-and-header-polish.md](005-tactile-hover-press-and-header-polish.md) | MEDIUM | DONE |

**Order**: `001` first (defines CSS tokens, keyframes, hover/press utilities, and reduced-motion rules) -> `002`, `003`, `004`, `005` in parallel.
