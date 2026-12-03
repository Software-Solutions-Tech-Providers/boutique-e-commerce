# 003 — Make ToastViewport entrance and dismissal smooth and interruptible

- **Status**: DONE
- **Commit**: f0904aa
- **Severity**: HIGH
- **Category**: Interruptibility / Physicality & origin
- **Estimated scope**: 1 file (`src/components/overlays/ToastViewport.tsx`)

## Problem

`src/components/overlays/ToastViewport.tsx:8-33` renders `toasts` directly and returns `null` when empty. New toasts teleport into view and dismissed/expired toasts vanish instantly without exiting motion.

```tsx
/* src/components/overlays/ToastViewport.tsx:8-20 — current */
if (toasts.length === 0) return null;
...
{toasts.map((toast) => (
  <div key={toast.id} role="status" className="...">
```

## Target

- Retain exiting toasts locally for `220ms` (`exitingIds`) so they fade and slide out (`opacity: 0; transform: translateY(8px) scale(0.97)`) with `pointer-events-none` instead of vanishing abruptly.
- Animate entering toasts via CSS transitions (`transition: transform 360ms var(--ease-out), opacity 320ms var(--ease-out)`) triggered from an initial `data-entered="false"` frame (`opacity: 0; transform: translateY(12px) scale(0.96)`) so rapid stacking retargets cleanly without restarting keyframes.

## Repo conventions to follow

- Reads `toasts` and `dismissToast` from `useUI()` (`src/context/UIContext.tsx`) without altering `UIContext.tsx`.

## Steps

1. Maintain a local `renderedToasts` list synchronized with `toasts` from `useUI()`, marking removed IDs as `exiting: true` for `220ms` before removal and tracking `enteredIds` via `requestAnimationFrame` for interruptible CSS transitions.
2. Apply `data-state="entering" | "open" | "closing"` styles using `--ease-out` and `pointer-events-none` on closing toasts.

## Boundaries

- Do NOT modify `src/context/UIContext.tsx`.
- Keep `aria-live="polite"` and `role="status"` semantics intact.

## Verification

- **Mechanical**: `npm run build` and `npm run lint` exit 0.
- **Feel check**: Spam "Add to bag" / wishlist toggles to stack 3 toasts rapidly; confirm new toasts enter smoothly from `translateY(12px) scale(0.96)`, existing toasts shift smoothly, and dismissed toasts fade/settle out cleanly.
- **Done when**: Enter and exit toast transitions work smoothly under rapid trigger and manual dismiss.
