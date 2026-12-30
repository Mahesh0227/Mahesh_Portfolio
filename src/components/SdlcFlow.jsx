import React, { useEffect, useState } from "react";
import {
  FaArrowLeft, FaArrowRight, FaCheckCircle, FaClipboardList, FaCode,
  FaCompass, FaDraftingCompass, FaPause, FaPlay, FaRocket, FaTools, FaVial,
} from "react-icons/fa";

const SDLC_PHASES = [
  {
    num: "01",
    short: "Planning",
    title: "Planning & Feasibility",
    color: "#F59E0B",
    Icon: FaCompass,
    summary:
      "Define goals, scope, budget, timelines, and resource needs so every feature starts with clear business alignment.",
    deliverables: ["Project Goals & Scope", "Timeline & Milestones", "Feasibility Check", "Resource Plan"],
    proof: "Scoped timelines and technical feasibility end to end for NRK Travels, BSH Taxi, and Tech Tammina LLC modules.",
  },
  {
    num: "02",
    short: "Requirements",
    title: "Requirement Analysis",
    color: "#FB923C",
    Icon: FaClipboardList,
    summary:
      "Gather and document functional and non-functional requirements (often into an SRS) with stakeholders and PMs.",
    deliverables: ["Functional Requirements", "Non-Functional Specs", "SRS Documentation", "Acceptance Criteria"],
    proof: "Collaborated directly with product managers, designers, and business stakeholders across enterprise and client builds.",
  },
  {
    num: "03",
    short: "Design",
    title: "Design",
    color: "#A78BFA",
    Icon: FaDraftingCompass,
    summary:
      "Map out architecture, data models, APIs, and UI workflows (high-level and low-level design).",
    deliverables: ["High-Level Design (HLD)", "Low-Level Design (LLD)", "SQL Schema & APIs", "JWT / RBAC Workflows"],
    proof: "Designed Spring Boot microservice architecture, MySQL schemas, JWT/RBAC layers, and SenseML prompt schemas.",
  },
  {
    num: "04",
    short: "Development",
    title: "Development (Coding)",
    color: "#22D3EE",
    Icon: FaCode,
    summary:
      "Write the actual code, use version control, and run code reviews or basic unit checks.",
    deliverables: ["Java / Spring Boot", "FastAPI & React", "Git / GitHub PRs", "Unit Checks & Reviews"],
    proof: "Shipped BSH Accounts (Spring Boot + JDBC), Medha XL Admin Portal, HTML→Excel Appian plugin, and payment/alert integrations.",
  },
  {
    num: "05",
    short: "Testing",
    title: "Testing",
    color: "#34D399",
    Icon: FaVial,
    summary:
      "Verify individual modules, integrations, full system behavior, and user acceptance to catch bugs.",
    deliverables: ["Unit Testing", "Integration & API QA", "System Testing (Postman)", "User Acceptance (UAT)"],
    proof: "Validated auth/token flows, SabPaisa/Cashfree checkouts, and 90–95% Sensible AI extraction accuracy across 300+ doc types.",
  },
  {
    num: "06",
    short: "Deployment",
    title: "Deployment",
    color: "#38BDF8",
    Icon: FaRocket,
    summary:
      "Release the build to production (manually or via CI/CD) and verify it runs cleanly.",
    deliverables: ["Maven Production Build", "Docker Containers", "AWS / Cloud Release", "Post-Release Smoke Test"],
    proof: "Containerized AMS & Fleet Management backends deployed on AWS plus 5 live client production platforms.",
  },
  {
    num: "07",
    short: "Maintenance",
    title: "Maintenance",
    color: "#EC4899",
    Icon: FaTools,
    summary:
      "Monitor performance, patch bugs, handle security updates, and ship improvements.",
    deliverables: ["Performance Monitoring", "Bug & Token Patching", "Security Updates", "Legacy JSP/JSF Support"],
    proof: "Ongoing production monitoring & legacy JSP/JSF support at Tech Tammina LLC and SEO/speed improvements for NRK Travels.",
  },
];

export default function SdlcFlow({ Reveal }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SDLC_PHASES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [autoPlay]);

  const current = SDLC_PHASES[activeIdx];
  const step = (delta) =>
    setActiveIdx((prev) => (prev + delta + SDLC_PHASES.length) % SDLC_PHASES.length);

  return (
    <section id="process" className="panel">
      <Reveal className="head" variant="clip">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            06 · 7-Phase SDLC Lifecycle
          </span>
          <h2>Interactive SDLC Flow</h2>
          <p className="head-sub">
            All 7 Software Development Life Cycle phases — click any stage to inspect deliverables,
            tools, and real production proof from my Java &amp; full-stack work.
          </p>
        </div>

        <button
          type="button"
          className={`btn glass sm${autoPlay ? " active-toggle" : ""}`}
          onClick={() => setAutoPlay((v) => !v)}
          aria-label={autoPlay ? "Pause SDLC walkthrough" : "Play SDLC walkthrough"}
        >
          {autoPlay ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {autoPlay ? "Pause Flow" : "Auto-Play Flow"}
        </button>
      </Reveal>

      {/* Clickable 7-Stage Horizontal SDLC Rail */}
      <div className="sdlc-rail" role="tablist" aria-label="SDLC phases">
        {SDLC_PHASES.map((phase, idx) => {
          const Icon = phase.Icon;
          const isActive = idx === activeIdx;
          const isDone = idx < activeIdx;
          return (
            <React.Fragment key={phase.num}>
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`sdlc-node${isActive ? " active" : ""}${isDone ? " done" : ""}`}
                style={{ "--pc": phase.color }}
                onClick={() => {
                  setActiveIdx(idx);
                  setAutoPlay(false);
                }}
              >
                <span className="sdlc-ico" aria-hidden="true">
                  <Icon />
                </span>
                <span className="sdlc-num mono">{phase.num}</span>
                <strong>{phase.short}</strong>
              </button>
              {idx < SDLC_PHASES.length - 1 && (
                <span
                  className={`sdlc-link${idx < activeIdx ? " lit" : ""}`}
                  aria-hidden="true"
                >
                  <i />
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Continuous Loop Indicator */}
      <div className="sdlc-loop-note mono" aria-hidden="true">
        <span>↺ Continuous lifecycle: Phase 07 (Maintenance) feeds improvements back into Phase 01 (Planning)</span>
      </div>

      {/* Active Phase Detail Panel */}
      <div
        className="sdlc-detail"
        style={{ "--pc": current.color }}
        role="tabpanel"
        aria-live="polite"
      >
        <div className="sdlc-detail-head">
          <div className="sdlc-detail-title">
            <span className="sdlc-badge-lg" aria-hidden="true">
              <current.Icon />
            </span>
            <div>
              <span className="mono sdlc-phase-tag">
                PHASE {current.num} OF 07
              </span>
              <h3>{current.title}</h3>
            </div>
          </div>
          <div className="sdlc-nav-btns">
            <button
              type="button"
              className="round-btn"
              onClick={() => {
                step(-1);
                setAutoPlay(false);
              }}
              aria-label="Previous SDLC phase"
            >
              <FaArrowLeft />
            </button>
            <button
              type="button"
              className="round-btn"
              onClick={() => {
                step(1);
                setAutoPlay(false);
              }}
              aria-label="Next SDLC phase"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>

        <p className="sdlc-summary">{current.summary}</p>

        <div className="sdlc-bottom-grid">
          <div className="sdlc-box">
            <small className="mono">Key Deliverables &amp; Tools</small>
            <div className="sdlc-chips">
              {current.deliverables.map((d) => (
                <span key={d}>
                  <FaCheckCircle aria-hidden="true" /> {d}
                </span>
              ))}
            </div>
          </div>

          <div className="sdlc-box proof">
            <small className="mono">Real Production Proof</small>
            <p>{current.proof}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
