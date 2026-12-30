import React, { useEffect, useRef } from "react";
import {
  FaArrowLeft, FaArrowRight, FaBriefcase, FaCheckCircle, FaExternalLinkAlt,
  FaFolderOpen, FaTimes,
} from "react-icons/fa";

const levelLabel = (lvl) => (lvl >= 90 ? "Expert" : lvl >= 84 ? "Strong" : "Proficient");

/**
 * Rich native <dialog> deep-dive popup when a visitor clicks any skill card.
 * Displays real matching Experience bullet points, clickable Project cards,
 * proficiency bar, and Previous / Next skill navigation.
 */
export default function SkillDetailModal({
  skill,
  context,
  usages,
  onClose,
  onPrev,
  onNext,
  onGoExperience,
  onInspectProject,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (skill && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (!skill && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [skill]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype)) pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (!("closedBy" in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [onClose]);

  const close = () => {
    const dialog = dialogRef.current;
    if (dialog && typeof dialog.close === "function" && dialog.open) dialog.close();
    else onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="skill-dialog"
      aria-labelledby="skill-dialog-title"
      {...{ closedby: "any" }}
    >
      {skill && (
        <div className="sd-inner" style={{ "--sc": skill.color }}>
          <div className="sd-head">
            <div className="sd-title-group">
              <span className="sd-ico" aria-hidden="true">
                <skill.Icon />
              </span>
              <div>
                <div className="sd-badges">
                  <span className="mono sd-tier">
                    {levelLabel(skill.level)} · {skill.level}%
                  </span>
                  <span className="mono sd-cat">{skill.tag}</span>
                  <span className="mono sd-count">
                    {usages.experiences.length}{" "}
                    {usages.experiences.length === 1 ? "Role" : "Roles"} ·{" "}
                    {usages.projects.length}{" "}
                    {usages.projects.length === 1 ? "Project" : "Projects"}
                  </span>
                </div>
                <h1 id="skill-dialog-title" className="sd-title">
                  {skill.name}
                </h1>
              </div>
            </div>
            <button
              type="button"
              className="round-btn"
              onClick={close}
              aria-label="Close skill details"
              autoFocus
            >
              <FaTimes />
            </button>
          </div>

          <div className="sd-body">
            <div className="sd-meter-wrap">
              <div className="sd-meter-labels mono">
                <span>Hands-on Proficiency</span>
                <strong>{skill.level}%</strong>
              </div>
              <div className="sd-meter" aria-hidden="true">
                <i style={{ width: `${skill.level}%` }} />
              </div>
              <p className="sd-context">{context}</p>
            </div>

            {/* Experience Matches */}
            <section className="sd-section">
              <div className="sd-sec-head">
                <h2>
                  <FaBriefcase aria-hidden="true" /> Where I Used It — Experience
                </h2>
                <button
                  type="button"
                  className="sd-jump"
                  onClick={() => {
                    close();
                    onGoExperience?.();
                  }}
                >
                  Full Timeline <FaArrowRight aria-hidden="true" />
                </button>
              </div>

              {usages.experiences.length > 0 ? (
                <div className="sd-exp-list">
                  {usages.experiences.map((exp) => (
                    <article key={exp.role} className="sd-exp-card">
                      <div className="sd-exp-top">
                        <div>
                          <strong>{exp.role}</strong>
                          <small>{exp.company}</small>
                        </div>
                        <span className="mono sd-dur">{exp.duration}</span>
                      </div>
                      <ul>
                        {(exp.matchedPoints.length > 0
                          ? exp.matchedPoints
                          : [exp.groups[0]?.points[0]].filter(Boolean)
                        ).map((pt, idx) => (
                          <li key={idx}>
                            <FaCheckCircle aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="sd-empty mono">
                  Applied daily across development, code reviews, API testing, and production deployments.
                </p>
              )}
            </section>

            {/* Project Matches */}
            <section className="sd-section">
              <div className="sd-sec-head">
                <h2>
                  <FaFolderOpen aria-hidden="true" /> Built With {skill.name} — Projects
                </h2>
              </div>

              {usages.projects.length > 0 ? (
                <div className="sd-proj-grid">
                  {usages.projects.map((p) => (
                    <button
                      key={p.title}
                      type="button"
                      className="sd-proj-card"
                      style={{ "--pc": p.accent }}
                      onClick={() => {
                        close();
                        onInspectProject?.(p);
                      }}
                    >
                      <div className="sd-proj-top">
                        <div>
                          <small className="mono">{p.kind}{p.date ? ` · ${p.date}` : ""}</small>
                          <strong>{p.title}</strong>
                        </div>
                        <FaExternalLinkAlt aria-hidden="true" className="sd-proj-ico" />
                      </div>
                      <p>{p.impact}</p>
                      <div className="chips">
                        {p.tags.slice(0, 4).map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="sd-empty mono">
                  Supports architecture, testing, or cloud workflows across all listed projects.
                </p>
              )}
            </section>
          </div>

          <div className="sd-footer">
            <button type="button" className="btn glass sm" onClick={onPrev}>
              <FaArrowLeft aria-hidden="true" /> Prev Skill
            </button>
            <button type="button" className="btn primary sm" onClick={close}>
              Done
            </button>
            <button type="button" className="btn glass sm" onClick={onNext}>
              Next Skill <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
