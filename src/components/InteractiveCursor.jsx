import React, { useEffect, useRef } from "react";

/**
 * Luxury fine-pointer interactive cursor:
 * - Instant crisp center dot
 * - Smooth lerp trailing ring that morphs over links/buttons/cards
 * - Context micro-label ("VIEW", "INSPECT", "COPY", "OPEN")
 * - Subtle fading diamond trail motes (pooled, zero React re-renders)
 * - Soft ambient radial aura
 * Automatically disabled on touch devices, prefers-reduced-motion, or when paused.
 */
export default function InteractiveCursor({ paused = false }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const auraRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const aura = auraRef.current;
    const trailLayer = trailRef.current;
    if (!dot || !ring || !label || !aura || !trailLayer) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;

    if (paused || reduced || !finePointer) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    document.documentElement.classList.add("has-custom-cursor");

    // Pre-allocate small trail mote pool (zero GC churn)
    const MOTE_COUNT = 10;
    const motes = Array.from({ length: MOTE_COUNT }, (_, idx) => {
      const el = document.createElement("span");
      el.className = `cursor-mote m${idx % 3}`;
      el.style.opacity = "0";
      trailLayer.appendChild(el);
      return { el, life: 0, x: 0, y: 0 };
    });
    let moteIdx = 0;
    let lastMoteX = 0;
    let lastMoteY = 0;

    let tx = -200;
    let ty = -200;
    let rx = -200;
    let ry = -200;
    let ax = window.innerWidth * 0.5;
    let ay = window.innerHeight * 0.35;
    let visible = false;
    let rafId = 0;

    const setCursorMode = (target) => {
      if (!target || !target.closest) {
        ring.dataset.mode = "";
        label.textContent = "";
        dot.style.opacity = visible ? "1" : "0";
        return;
      }

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        ring.dataset.mode = "text";
        label.textContent = "";
        dot.style.opacity = "0";
        return;
      }

      dot.style.opacity = visible ? "1" : "0";

      if (target.closest("button.thumb")) {
        ring.dataset.mode = "label";
        label.textContent = "VIEW";
      } else if (target.closest(".tech-tile, .matrix-row")) {
        ring.dataset.mode = "label";
        label.textContent = "INSPECT";
      } else if (target.closest(".copy-email-chip, .copy-row")) {
        ring.dataset.mode = "label";
        label.textContent = "COPY";
      } else if (target.closest("a[href]")) {
        ring.dataset.mode = "hover";
        label.textContent = "";
      } else if (target.closest("button, [role='tab'], .arch-node, .rbac-pill")) {
        ring.dataset.mode = "hover";
        label.textContent = "";
      } else {
        ring.dataset.mode = "";
        label.textContent = "";
      }
    };

    const isDialogOpen = () => Boolean(document.querySelector("dialog[open]"));

    const syncCursorVisibility = () => {
      if (isDialogOpen()) {
        document.documentElement.classList.remove("has-custom-cursor");
        dot.classList.remove("show");
        ring.classList.remove("show");
        ring.classList.remove("pressed");
        ring.dataset.mode = "";
        label.textContent = "";
        for (let i = 0; i < MOTE_COUNT; i++) {
          motes[i].life = 0;
          motes[i].el.style.opacity = "0";
        }
        return false;
      }
      document.documentElement.classList.add("has-custom-cursor");
      return true;
    };

    // Immediately react when any <dialog> opens or closes (native top-layer sits above z-index)
    const mo = new MutationObserver(() => {
      const canShow = syncCursorVisibility();
      if (canShow && visible) {
        rx = tx;
        ry = ty;
        dot.classList.add("show");
        ring.classList.add("show");
      }
    });
    mo.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;

      if (!syncCursorVisibility()) {
        visible = true;
        return;
      }

      if (!visible) {
        visible = true;
        rx = tx;
        ry = ty;
      }
      dot.classList.add("show");
      ring.classList.add("show");

      // Emit a subtle trail mote only when mouse travels >= 26px
      if (Math.hypot(tx - lastMoteX, ty - lastMoteY) >= 26) {
        const m = motes[moteIdx];
        m.x = tx;
        m.y = ty;
        m.life = 1;
        moteIdx = (moteIdx + 1) % MOTE_COUNT;
        lastMoteX = tx;
        lastMoteY = ty;
      }

      setCursorMode(e.target);
    };

    const onDown = () => {
      if (!isDialogOpen()) ring.classList.add("pressed");
    };
    const onUp = () => ring.classList.remove("pressed");
    const onLeave = () => {
      visible = false;
      dot.classList.remove("show");
      ring.classList.remove("show");
    };
    const onEnter = () => {
      visible = true;
      if (syncCursorVisibility()) {
        dot.classList.add("show");
        ring.classList.add("show");
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const tick = () => {
      // Smooth lerp follow
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ax += (tx - ax) * 0.065;
      ay += (ty - ay) * 0.065;

      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      aura.style.transform = `translate3d(${ax - 220}px, ${ay - 220}px, 0)`;

      // Decay trail motes
      for (let i = 0; i < MOTE_COUNT; i++) {
        const m = motes[i];
        if (m.life > 0) {
          m.life = Math.max(0, m.life - 0.045);
          m.el.style.opacity = (m.life * 0.58).toFixed(3);
          m.el.style.transform = `translate3d(${m.x}px, ${m.y}px, 0) translate(-50%, -50%) rotate(45deg) scale(${(0.35 + m.life * 0.65).toFixed(2)})`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      mo.disconnect();
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      trailLayer.innerHTML = "";
    };
  }, [paused]);

  return (
    <>
      <div ref={auraRef} className="cursor-aura" aria-hidden="true" />
      <div ref={trailRef} className="cursor-trail-layer" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label mono" />
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
