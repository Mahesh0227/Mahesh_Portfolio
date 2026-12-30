import React, { useEffect, useRef } from "react";
import {
  FaCopy, FaDownload, FaEnvelope, FaExternalLinkAlt, FaGithub, FaLinkedin,
  FaPhone, FaPrint, FaTimes, FaWhatsapp,
} from "react-icons/fa";
import {
  CERTS, EDUCATION, EMAIL, EXPERIENCES, FULL_NAME, GITHUB_URL, LINKEDIN_URL,
  LOCATION, PHONE, PHONE_HREF, PORTFOLIO_URL, PROJECTS, RESUME_SUMMARY, RESUME_URL,
  TECH, WHATSAPP_HREF,
} from "../data/portfolioData";

export default function ResumeModal({ open, onClose, onCopyEmail, onCopyPhone, onCopySummary }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (!open && dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [open]);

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

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="resume-dialog"
      aria-labelledby="resume-dialog-title"
      {...{ closedby: "any" }}
    >
      {open && (
        <div className="resume-modal-inner">
        <div className="resume-toolbar">
          <div>
            <h1 id="resume-dialog-title" className="resume-title">
              {FULL_NAME} — Resume
            </h1>
            <p className="resume-meta mono">
              Java Developer · Core &amp; Advanced Java · Spring Boot · Microservices · Spring Security
            </p>
          </div>
          <div className="resume-toolbar-actions">
            <button type="button" className="btn glass sm" onClick={onCopySummary}>
              <FaCopy aria-hidden="true" /> Copy Summary
            </button>
            <button type="button" className="btn glass sm" onClick={() => window.print()}>
              <FaPrint aria-hidden="true" /> Print
            </button>
            <a className="btn primary sm" href={RESUME_URL} download>
              <FaDownload aria-hidden="true" /> PDF
            </a>
            <button
              type="button"
              className="round-btn"
              onClick={close}
              aria-label="Close interactive resume"
              autoFocus
            >
              <FaTimes />
            </button>
          </div>
        </div>

        <div className="resume-sheet">
          <div className="resume-contact-strip">
            <button type="button" onClick={onCopyEmail}>
              <FaEnvelope /> {EMAIL}
            </button>
            <button type="button" onClick={onCopyPhone}>
              <FaPhone /> {PHONE}
            </button>
            <a href={PHONE_HREF}>Call</a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp /> WhatsApp
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              <FaGithub /> Mahesh0227
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <FaLinkedin /> LinkedIn
            </a>
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
              Portfolio <FaExternalLinkAlt />
            </a>
            <span>{LOCATION}</span>
          </div>

          <section className="rs-sec">
            <h2>Summary</h2>
            <p>{RESUME_SUMMARY}</p>
          </section>

          <section className="rs-sec">
            <h2>Experience</h2>
            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="rs-item">
                <div className="rs-item-head">
                  <div>
                    <strong>{exp.role}</strong> · <span>{exp.company}</span>
                  </div>
                  <em className="mono">{exp.duration}</em>
                </div>
                {exp.groups.map((g, gi) => (
                  <ul key={gi}>
                    {g.points.map((pt, pi) => (
                      <li key={pi}>{pt}</li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </section>

          <section className="rs-sec">
            <h2>Technical Skills</h2>
            <div className="rs-skills">
              {TECH.map((g) => (
                <div key={g.group}>
                  <strong>{g.group}:</strong>{" "}
                  <span>{g.items.map((i) => i.name).join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rs-sec">
            <h2>Key Projects</h2>
            <div className="rs-projects">
              {PROJECTS.slice(0, 4).map((p) => (
                <div key={p.title} className="rs-proj">
                  <strong>
                    {p.title} {p.date ? `(${p.date})` : ""}
                  </strong>
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="rs-two-col">
            <section className="rs-sec">
              <h2>Education</h2>
              {EDUCATION.map((ed) => (
                <div key={ed.title} className="rs-edu">
                  <strong>{ed.title}</strong>
                  <p>{ed.school}</p>
                  <small className="mono">{ed.meta}</small>
                </div>
              ))}
            </section>
            <section className="rs-sec">
              <h2>Certifications</h2>
              <ul className="rs-certs">
                {CERTS.map((c) => (
                  <li key={c.name}>
                    <strong>{c.name}</strong> — {c.issuer} ({c.year})
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
      )}
    </dialog>
  );
}
