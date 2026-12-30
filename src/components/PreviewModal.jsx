import React, { useEffect, useRef, useState } from "react";
import { FaTimes, FaExternalLinkAlt, FaCheckCircle, FaLayerGroup } from "react-icons/fa";
import FleetMock from "./FleetMock";

export const shotUrl = (url, w = 900) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=${w}&h=${Math.round(w * 0.625)}`;
export const hostOf = (url) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function Shot({ p, w = 900, className = "", fallback = null, auto = true }) {
  const [src, setSrc] = useState(`/projects/${p.slug}.png`);
  const [stage, setStage] = useState(0); // 0 local, 1 auto mshot, 2 fallback
  const [tries, setTries] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    setSrc(`/projects/${p.slug}.png`);
    setStage(0);
    setTries(0);
  }, [p.slug]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onError = () => {
    if (stage === 0 && auto && p.preview) {
      setStage(1);
      setSrc(shotUrl(p.preview, w));
    } else {
      setStage(2);
    }
  };

  const onLoad = (e) => {
    if (stage === 1 && e.target.naturalWidth < w * 0.6) {
      if (tries >= 6) return setStage(2);
      timer.current = setTimeout(() => {
        setTries((t) => t + 1);
        setSrc(`${shotUrl(p.preview, w)}&r=${tries + 1}`);
      }, 2500);
    }
  };

  if (stage === 2) return fallback;
  return (
    <img
      className={`shot ${className}`}
      src={src}
      alt={`${p.title} interface preview`}
      onError={onError}
      onLoad={onLoad}
    />
  );
}

export function BrowserFrame({ p, children }) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="addr">{p.preview ? hostOf(p.preview) : `${p.kind.toLowerCase()} · internal`}</span>
      </div>
      <div className="browser-view">{children}</div>
    </div>
  );
}

function ModalFallback({ p }) {
  return (
    <div className="modal-fallback">
      <div className="mock-icons" aria-hidden="true">
        {p.Icons.map((I, k) => (
          <I key={k} />
        ))}
      </div>
      <h2>{p.title}</h2>
      <p>{p.description}</p>
      <div className="chips center">
        {p.tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
      {p.preview && (
        <a className="btn primary sm" href={p.preview} target="_blank" rel="noopener noreferrer">
          Open live site <FaExternalLinkAlt />
        </a>
      )}
    </div>
  );
}

/**
 * Accessible native <dialog> modal supporting both live web preview and detailed case study view.
 * Includes progressive fallback for browsers lacking <dialog closedby="any">.
 */
export default function PreviewModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    setLive(false);
    if (project && !dialog.open) {
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    } else if (!project && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback where HTMLDialogElement.prototype.closedBy is unsupported
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const onPointerUp = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      {...{ closedby: "any" }}
    >
      {project && (
        <div className="modal-inner">
          <div className="modal-head">
            <div>
              <h1 id="project-dialog-title" className="modal-title">
                {project.title}
              </h1>
              <p className="modal-sub">
                {project.kind} · <span>{project.impact}</span>
              </p>
            </div>
            <div className="modal-actions">
              {project.preview && (
                <>
                  <button
                    type="button"
                    className={`btn glass sm${live ? " active-toggle" : ""}`}
                    onClick={() => setLive((v) => !v)}
                  >
                    {live ? "Screenshot" : "Live preview"}
                  </button>
                  <a
                    className="btn primary sm"
                    href={project.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open site <FaExternalLinkAlt />
                  </a>
                </>
              )}
              <button
                type="button"
                className="round-btn"
                onClick={closeDialog}
                aria-label="Close dialog"
                autoFocus
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {project.preview ? (
            <>
              <BrowserFrame p={project}>
                {live ? (
                  <iframe
                    className="live-frame"
                    src={project.preview}
                    title={`${project.title} live website`}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <Shot
                    p={project}
                    w={1400}
                    className="shot-lg"
                    auto={project.mock !== "fleet"}
                    fallback={
                      project.mock === "fleet" ? <FleetMock /> : <ModalFallback p={project} />
                    }
                  />
                )}
              </BrowserFrame>
              {live && (
                <p className="frame-note">
                  If the embedded view appears blank, the site restricts framing — use “Open site”.
                </p>
              )}
            </>
          ) : (
            <div className="case-study-box">
              <div className="case-study-banner" style={{ "--c": project.accent }}>
                <div className="case-icons" aria-hidden="true">
                  {project.Icons.map((I, k) => (
                    <span key={k}>
                      <I />
                    </span>
                  ))}
                </div>
                <span className="eyebrow">Architecture Snapshot</span>
                <p>{project.description}</p>
              </div>
            </div>
          )}

          <div className="modal-details">
            <div className="modal-highlights">
              <h2>
                <FaLayerGroup aria-hidden="true" /> Key Engineering Highlights
              </h2>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>
                    <FaCheckCircle aria-hidden="true" /> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="modal-stack">
              <h2>Tech Stack</h2>
              <div className="chips">
                {project.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              {project.links.length > 0 && (
                <div className="modal-links">
                  {project.links.map((l) => (
                    <a
                      key={l.label}
                      className="btn glass sm"
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.label} <FaExternalLinkAlt />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
