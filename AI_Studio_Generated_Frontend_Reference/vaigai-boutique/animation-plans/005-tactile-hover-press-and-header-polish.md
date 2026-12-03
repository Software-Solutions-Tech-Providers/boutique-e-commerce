# 005 — Remove transition-all, add tactile press feedback, and polish header mega-menu

- **Status**: DONE
- **Commit**: f0904aa
- **Severity**: MEDIUM
- **Category**: Performance / Physicality & origin / Accessibility
- **Estimated scope**: 4 files (`ProductCard.tsx`, `WatchAndBuyStrip.tsx`, `SiteHeader.tsx`, `WhatsAppFab.tsx`)

## Problem

1. `src/components/catalog/ProductCard.tsx:59` (`transition-all hover:scale-105`) and `src/components/layout/WhatsAppFab.tsx:29` (`hover:scale-105 transition-all`) use `transition-all` and ungated hover scales on touch devices, and lack `:active` press feedback (`ProductCard.tsx:101` too).
2. `src/components/home/WatchAndBuyStrip.tsx:49` uses `group-hover:scale-110 transition-transform` ungated on touch.
3. `src/components/layout/SiteHeader.tsx:164-234` pops the mega-menu and wishlist/bag count badges in abruptly without `top center` origin or easing.

## Target

- Replace every `transition-all` in owned components with explicit property lists (`transition-[transform,color,background-color,border-color] duration-[180ms] ease-[var(--ease-out)]`).
- Gate hover scaling behind `.hover-scale-sm` (`@media (hover: hover) and (pointer: fine)` -> `scale(1.05)` at `180ms var(--ease-out)`), and add `.press-tactile` (`:active { transform: scale(0.97); }`, `140ms var(--ease-out)`).
- Animate `SiteHeader` floating mega-menu container from `transform-origin: top center` (`scale(0.97) translateY(-4px)` + `opacity: 0` -> `1` in `180ms var(--ease-out)`) without re-triggering the container entrance when hovering horizontally between sibling mega-menu items (animate only open/close of the mega-menu shell, plus subtle opacity fade on column content swap).
- Add crisp `vb-badge-pop` (`scale(0.82)` -> `1`, `160ms var(--ease-out)`) on wishlist/cart count badges when they mount.

## Repo conventions to follow

- Uses `--ease-out`, `--dur-fast`, `.hover-scale-sm`, `.press-tactile`, `.vb-mega-enter`, and `.vb-badge-pop` defined in `src/index.css`.

## Steps

1. Update `ProductCard.tsx` (wishlist button, title link, Add to bag CTA) to use explicit transition properties, `.hover-scale-sm`, and `.press-tactile`.
2. Update `WatchAndBuyStrip.tsx` play icon badge to use `.hover-scale-sm` and card `.press-tactile`.
3. Update `WhatsAppFab.tsx` to replace `transition-all` with explicit `transition-[transform,background-color]` + `.hover-scale-sm` + `.press-tactile`.
4. Update `SiteHeader.tsx` mega-menu popover (`transform-origin: top center`, `vb-mega-enter`), chevron (`var(--ease-out)`), and count badges (`vb-badge-pop`).

## Boundaries

- Do NOT edit `src/App.tsx`, `src/data/*`, `src/components/dev/*`, or pages.
- Keep `WhatsAppFab` responsive bottom offsets (`bottom-[92px]`, `bottom-[74px]`, `bottom-5`) untouched.

## Verification

- **Mechanical**: `npm run build` and `npm run lint` exit 0.
- **Feel check**:
  - Pressing `Add to bag` or wishlist heart gives instant `140ms` tactile scale-down (`0.97`).
  - Hovering desktop nav triggers smoothly opens the mega-menu from `top center`, and moving horizontally across nav links swaps columns cleanly without re-bouncing the outer card.
- **Done when**: Zero `transition-all` remains in owned files and all hover/press/menu transitions use shared tokens.
