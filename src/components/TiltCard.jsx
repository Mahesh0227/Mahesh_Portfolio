import React, { useRef } from "react";

/**
 * Glass surface wrapper with cursor-tracking radial spotlight glow
 * and optional gentle 3D perspective tilt on hover.
 */
export default function TiltCard({
  children,
  className = "",
  tilt = false,
  maxTilt = 5,
  as: Tag = "div",
  style,
  ...rest
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--glow-op", "1");

    if (tilt) {
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--glow-op", "0");
    if (tilt) {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    }
  };

  return (
    <Tag
      ref={ref}
      className={`spotlight-card${tilt ? " tilt-card" : ""} ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
