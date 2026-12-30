import React, { useEffect, useRef } from "react";

/**
 * Interactive ambient neural constellation background on a lightweight 2D canvas.
 * Pauses automatically when motionPaused=true or prefers-reduced-motion: reduce.
 */
export default function NeuralCanvas({ theme = "dark", paused = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 640 ? 28 : width < 1100 ? 48 : 66;
    const linkDist = width < 640 ? 115 : 155;

    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      r: Math.random() * 1.9 + 1.1,
      hue: idx % 3 === 0 ? "cyan" : idx % 3 === 1 ? "violet" : "emerald",
      phase: Math.random() * Math.PI * 2,
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const isDark = theme === "dark";
    const palette = isDark
      ? {
          violet: "167, 139, 250",
          cyan: "34, 211, 238",
          emerald: "52, 211, 153",
          line: "139, 92, 246",
          lineAlpha: 0.22,
          nodeAlpha: 0.72,
        }
      : {
          violet: "109, 40, 217",
          cyan: "8, 145, 178",
          emerald: "5, 150, 105",
          line: "109, 40, 217",
          lineAlpha: 0.14,
          nodeAlpha: 0.5,
        };

    const drawFrame = (t) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!paused && !prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < -20) a.x = width + 20;
          if (a.x > width + 20) a.x = -20;
          if (a.y < -20) a.y = height + 20;
          if (a.y > height + 20) a.y = -20;

          if (pointer.active) {
            const dx = pointer.x - a.x;
            const dy = pointer.y - a.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 26000 && d2 > 4) {
              const force = (1 - Math.sqrt(d2) / 161) * 0.015;
              a.x -= dx * force;
              a.y -= dy * force;
            }
          }
        }

        // Synaptic links
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const strength = 1 - dist / linkDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${palette.line}, ${(strength * palette.lineAlpha).toFixed(3)})`;
            ctx.lineWidth = strength * 1.15;
            ctx.stroke();
          }
        }

        // Cursor tether
        if (pointer.active && !paused && !prefersReduced) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 175) {
            const strength = 1 - dist / 175;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${palette.cyan}, ${(strength * (isDark ? 0.36 : 0.22)).toFixed(3)})`;
            ctx.lineWidth = strength * 1.1;
            ctx.stroke();
          }
        }

        // Node glow
        const pulse = paused || prefersReduced ? 1 : 0.8 + 0.25 * Math.sin(t * 0.002 + a.phase);
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * pulse, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette[a.hue]}, ${(palette.nodeAlpha * pulse).toFixed(3)})`;
        ctx.fill();
      }
    };

    const loop = (t) => {
      drawFrame(t);
      if (!paused && !prefersReduced) {
        rafId = requestAnimationFrame(loop);
      }
    };

    drawFrame(0);
    if (!paused && !prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [theme, paused]);

  return <canvas ref={canvasRef} className="neural-canvas" aria-hidden="true" />;
}
