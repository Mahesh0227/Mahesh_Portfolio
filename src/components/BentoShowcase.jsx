import React, { useEffect, useState } from "react";
import {
  FaCheckCircle, FaClock, FaLock, FaServer, FaShieldAlt, FaTimesCircle,
} from "react-icons/fa";
import { MdOutlineAutoAwesome } from "react-icons/md";
import TiltCard from "./TiltCard";

const RBAC_ROLES = {
  ADMIN: {
    color: "#34D399",
    badge: "ROLE_ADMIN",
    desc: "Full multi-company AMS, Fleet, billing & user management.",
    endpoints: [
      { method: "GET", path: "/api/v1/fleet/vehicles", ok: true },
      { method: "POST", path: "/api/v1/accounts/entries", ok: true },
      { method: "POST", path: "/api/v1/plugin/html-to-xlsx", ok: true },
      { method: "DELETE", path: "/api/v1/users/{id}", ok: true },
    ],
  },
  MANAGER: {
    color: "#22D3EE",
    badge: "ROLE_MANAGER",
    desc: "Manages trips, accounts reporting & Appian Excel exports.",
    endpoints: [
      { method: "GET", path: "/api/v1/fleet/vehicles", ok: true },
      { method: "POST", path: "/api/v1/accounts/entries", ok: true },
      { method: "POST", path: "/api/v1/plugin/html-to-xlsx", ok: true },
      { method: "DELETE", path: "/api/v1/users/{id}", ok: false },
    ],
  },
  OPERATOR: {
    color: "#A78BFA",
    badge: "ROLE_OPERATOR",
    desc: "Views assigned vehicles/trips and triggers Excel reports.",
    endpoints: [
      { method: "GET", path: "/api/v1/fleet/vehicles", ok: true },
      { method: "POST", path: "/api/v1/accounts/entries", ok: false },
      { method: "POST", path: "/api/v1/plugin/html-to-xlsx", ok: true },
      { method: "DELETE", path: "/api/v1/users/{id}", ok: false },
    ],
  },
  GUEST: {
    color: "#F43F5E",
    badge: "UNAUTHENTICATED",
    desc: "Blocked by Spring Security JWT filter — returns 401.",
    endpoints: [
      { method: "GET", path: "/api/v1/fleet/vehicles", ok: false },
      { method: "POST", path: "/api/v1/accounts/entries", ok: false },
      { method: "POST", path: "/api/v1/plugin/html-to-xlsx", ok: false },
      { method: "DELETE", path: "/api/v1/users/{id}", ok: false },
    ],
  },
};

function LiveClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata",
          }).format(new Date())
        );
      } catch {
        setTime("IST Active");
      }
    };
    fmt();
    const id = setInterval(fmt, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="mono clock-digits">{time || "IST · Live"}</span>;
}

export default function BentoShowcase({ onOpenResume }) {
  const [role, setRole] = useState("ADMIN");
  const cur = RBAC_ROLES[role];

  return (
    <section className="bento-showcase" aria-label="Interactive engineering proof of work">
      <div className="bento-grid">
        {/* Card 1: Interactive Spring Security + RBAC Matrix */}
        <TiltCard className="card bento-card bento-rbac" style={{ "--c": cur.color }}>
          <div className="bento-head">
            <div>
              <span className="mono bento-kicker">
                <FaShieldAlt aria-hidden="true" /> Spring Security · Live Simulator
              </span>
              <h3>Interactive RBAC &amp; JWT Access Matrix</h3>
            </div>
            <span className="mono rbac-badge">{cur.badge}</span>
          </div>

          <div className="rbac-tabs" role="tablist" aria-label="Simulate JWT role">
            {Object.keys(RBAC_ROLES).map((r) => (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={role === r}
                className={`rbac-pill mono${role === r ? " on" : ""}`}
                onClick={() => setRole(r)}
              >
                {r}
              </button>
            ))}
          </div>

          <p className="rbac-desc">{cur.desc}</p>

          <ul className="rbac-list" aria-live="polite">
            {cur.endpoints.map((ep) => (
              <li key={ep.path} className={ep.ok ? "allow" : "deny"}>
                <span className="mono ep-method">{ep.method}</span>
                <code className="mono ep-path">{ep.path}</code>
                <span className="mono ep-status">
                  {ep.ok ? (
                    <>
                      <FaCheckCircle aria-hidden="true" /> 200 OK
                    </>
                  ) : (
                    <>
                      <FaTimesCircle aria-hidden="true" /> {role === "GUEST" ? "401" : "403"}
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </TiltCard>

        {/* Card 2: Production Boot Log Console */}
        <TiltCard className="card bento-card bento-console">
          <div className="bento-head">
            <div>
              <span className="mono bento-kicker">
                <FaServer aria-hidden="true" /> Production Runtime
              </span>
              <h3>Docker + Spring Boot Health</h3>
            </div>
            <span className="mono ok-chip">● UP</span>
          </div>

          <pre className="boot-log mono">
            <code>
              {`$ docker compose up -d ams-fleet-api
[INFO] Starting FleetApplication (Java 17)
[INFO] HikariPool-1 - MySQL connected ✓
[INFO] Spring Security JWT filter chain active
[INFO] FastAPI + SenseML worker pool ready
[INFO] Started in 1.42s · AWS ECS healthy`}
            </code>
          </pre>

          <div className="bento-foot mono">
            <span><FaLock aria-hidden="true" /> Secure Coding</span>
            <span>Unit Tested</span>
            <span>Code Reviewed</span>
          </div>
        </TiltCard>

        {/* Card 3: Live Hyderabad IST Clock & Recruiter Quick Action */}
        <TiltCard tilt maxTilt={5} className="card bento-card bento-clock">
          <span className="mono bento-kicker">
            <FaClock aria-hidden="true" /> Hyderabad, India · IST
          </span>
          <div className="clock-wrap">
            <LiveClock />
            <small>Remote-friendly · Quick response</small>
          </div>
          <div className="clock-actions">
            <button type="button" className="btn primary sm wide" onClick={onOpenResume}>
              Open Interactive Resume
            </button>
          </div>
        </TiltCard>

        {/* Card 4: AI Document Extraction Meter */}
        <TiltCard tilt maxTilt={5} className="card bento-card bento-ai">
          <span className="mono bento-kicker">
            <MdOutlineAutoAwesome aria-hidden="true" /> Sensible AI · SenseML
          </span>
          <div className="ai-meter-num">
            <strong className="grad-text">90–95%</strong>
            <span>Validated Extraction Accuracy</span>
          </div>
          <div className="meter-track" aria-hidden="true">
            <i />
          </div>
          <div className="ai-meter-meta mono">
            <span>300+ Doc Types</span>
            <span>Hours → Seconds</span>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
