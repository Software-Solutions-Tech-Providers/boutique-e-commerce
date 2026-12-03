# 002 — Choreograph coordinated enter and exit transitions for drawers, sheets, and modals

- **Status**: DONE
- **Commit**: f0904aa
- **Severity**: HIGH
- **Category**: Missed opportunity / Physicality & origin / Interruptibility
- **Estimated scope**: 6 files (`CartDrawer.tsx`, `MobileNavDrawer.tsx`, `MobileFilterSheet.tsx`, `SearchOverlay.tsx`, `SizeGuideModal.tsx`, `ReelPlayerModal.tsx`)

## Problem

Every overlay, drawer, sheet, and modal unmounts immediately on close and mounts instantaneously on open:
- `src/components/overlays/CartDrawer.tsx:47` (`if (!isDrawerOpen) return null;`) and line 105 (`transition-all duration-300` animating layout `width`).
- `src/components/layout/MobileNavDrawer.tsx:29` (`if (!isMobileMenuOpen) return null;`).
- `src/components/catalog/MobileFilterSheet.tsx:26` (`if (!open) return null;`).
- `src/components/overlays/SearchOverlay.tsx:10` (`if (!isSearchOpen) return null;`).
- `src/components/overlays/SizeGuideModal.tsx:18` (`if (!isSizeGuideOpen) return null;`).
- `src/components/overlays/ReelPlayerModal.tsx:28` (`if (activeReelIndex === null) return null;`).

## Target

- Use an interruptible two-phase presence state (`rendered` + `closing`) in each overlay so opening mid-close immediately cancels the exit timer and returns to `open`, and closing marks the root wrapper `pointer-events-none` + `data-state="closing"` for `220ms` (`--dur-exit`) before unmounting.
- **One entrance per container**: backdrop fades (`opacity 0 -> 1` in `220ms var(--ease-out)`), while the container moves as a single unit (`--ease-drawer` `340ms` slide from `100%` right/left/bottom for `CartDrawer`, `MobileNavDrawer`, `MobileFilterSheet`; `translateY(-16px)` + `opacity` at `220ms var(--ease-out)` for `SearchOverlay`; `scale(0.95)` + `opacity` from `center` at `220ms var(--ease-out)` for `SizeGuideModal` and `ReelPlayerModal`).
- **Exits match entries** and are shorter (`220ms` / `180ms`): e.g. `CartDrawer` slides in from right (`translateX(100%) -> 0`) and exits right (`0 -> translateX(100%)`).
- Replace `CartDrawer.tsx:105` `width` animation with `transform: scaleX(${shippingPct / 100})` anchored at `origin-left` (`transition: transform 280ms var(--ease-out)`).
- In `ReelPlayerModal`, crossfade image/caption on `activeReelIndex` switch (`vb-fade-in` keyed on reel id).

## Repo conventions to follow

- Preserve existing `useUI()` / `useCart()` hook contracts (`isDrawerOpen`, `isMobileMenuOpen`, `isSearchOpen`, `isSizeGuideOpen`, `activeReelIndex`) without modifying context files.

## Steps

1. Update `CartDrawer.tsx` with interruptible exit state, `data-state` backdrop + right-drawer slide classes, GPU `scaleX` shipping bar, and `:active` press feedback on buttons.
2. Update `MobileNavDrawer.tsx` with interruptible exit state and left-drawer slide choreography.
3. Update `MobileFilterSheet.tsx` with interruptible exit state and bottom-sheet vertical slide choreography.
4. Update `SearchOverlay.tsx` with interruptible exit state and top-panel slide-fade choreography.
5. Update `SizeGuideModal.tsx` and `ReelPlayerModal.tsx` with interruptible exit state and `scale(0.95) -> 1` modal choreography + reel switch fade.

## Boundaries

- Do NOT modify `src/context/*`, `src/App.tsx`, `src/data/*`, or `src/components/dev/*`.
- Keep all Escape-key and backdrop-click close behaviors intact.

## Verification

- **Mechanical**: `npm run build` and `npm run lint` exit 0.
- **Feel check**:
  - Open and close each overlay at 10% speed in DevTools Animations: backdrop and panel start together, slide/scale smoothly with zero child stagger, and re-opening mid-close never flashes or resets abruptly.
  - Clicking outside during exit is never blocked (`pointer-events-none` on closing wrapper).
- **Done when**: All 6 overlays animate smoothly in and out and handle rapid open/close toggling cleanly.
