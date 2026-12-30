import { useEffect } from "react";

/**
 * Lightweight, zero-dependency inertial smooth wheel scrolling (Lenis-style).
 * Makes mouse-wheel scrolling glide slowly and smoothly with gentle deceleration.
 * Automatically skips inside dialogs, inputs, code blocks, touch devices,
 * prefers-reduced-motion, or when animations are paused.
 */
export default function useSmoothScroll({ paused = false } = {}) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;

    if (paused || reduced || !finePointer) return;

    const root = document.documentElement;
    const prevScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let running = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const hasInnerScroll = (el) => {
      let node = el;
      while (node && node !== document.body && node !== root) {
        if (node.tagName === "DIALOG" && node.open) return true;
        if (
          node.matches &&
          node.matches(
            "textarea, select, .cmd-list, .resume-sheet, .modal-inner, .browser-view, .arch-flow, .boot-log"
          )
        ) {
          const canScrollY = node.scrollHeight > node.clientHeight + 2;
          if (canScrollY || node.tagName === "TEXTAREA" || node.tagName === "SELECT") {
            return true;
          }
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      // Slow, silky inertia easing
      currentY += diff * 0.068;

      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo(0, Math.round(currentY));
        running = false;
        rafId = 0;
        return;
      }

      window.scrollTo(0, currentY);
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onWheel = (e) => {
      // Allow browser zoom (Ctrl/Cmd + wheel) & horizontal trackpad gestures
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.querySelector("dialog[open]")) return;
      if (hasInnerScroll(e.target)) return;

      e.preventDefault();

      // Normalize line/page wheel units
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      // Keep glide measured and controlled (slightly softer for slow cinematic feel)
      const clamped = Math.max(-240, Math.min(240, delta * 0.88));
      if (!running) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(maxScroll(), targetY + clamped));
      start();
    };

    // Sync if user drags scrollbar, uses keyboard, or clicks anchor links
    const onScroll = () => {
      if (!running) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const stopOnUserJump = () => {
      if (running) {
        cancelAnimationFrame(rafId);
        running = false;
        rafId = 0;
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onKeyDown = (e) => {
      if (["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown"].includes(e.key)) {
        stopOnUserJump();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", stopOnUserJump, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      root.style.scrollBehavior = prevScrollBehavior;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", stopOnUserJump);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [paused]);
}
