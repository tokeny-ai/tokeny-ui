# @tokeny/ui Agent Guidelines

**Browser Support:** Target modern Chromium, Safari, and desktop WebViews (Electron/Tauri/WebView2). Allow Baseline Newly Available features with lightweight progressive-enhancement fallbacks (feature-detected via `@supports` / `CSS.supports` / prototype checks) and zero heavy runtime polyfill dependencies.

## Key Standards
- **Single token source:** Keep shared tokens, native Top-Layer styles, scrollbars, and forced-colors rules in `src/tokens.css`, imported by both `src/styles.css` (Tailwind v3) and `src/v4.css` (Tailwind v4).
- **IME safety:** All custom `keydown` Enter/submit handlers on `<input>` or `<textarea>` must guard with `isImeComposing(event)` (`event.nativeEvent.isComposing || event.keyCode === 229`).
- **Native overlays:** Prefer `<dialog>` (`showModal()`) for modal overlays and the Popover API (`popover="auto" | "manual"`) with CSS Anchor Positioning (falling back to `useFloating` when `position-area` is unavailable) for non-modal overlays.
- **Reduced motion & Forced Colors:** Opt into spatial motion via `@media (prefers-reduced-motion: no-preference)`, dampen continuous indicators under `prefers-reduced-motion: reduce`, and keep focus/active indicators visible in `@media (forced-colors: active)`.
