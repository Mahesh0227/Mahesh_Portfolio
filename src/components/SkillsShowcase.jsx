import React, { useMemo, useState } from "react";
import {
  FaArrowRight, FaBriefcase, FaCheckCircle, FaCloud, FaFolderOpen,
  FaJava, FaList, FaSearch, FaThLarge, FaTimes,
} from "react-icons/fa";
import { MdOutlineAutoAwesome } from "react-icons/md";
import { CONCEPTS, EXPERIENCES, PROJECTS, TECH } from "../data/portfolioData";
import TiltCard from "./TiltCard";
import SkillDetailModal from "./SkillDetailModal";

const SKILL_CONTEXT = {
  "Java (Core & Adv.)": "Core production language at Tech Tammina LLC — OOP, Multithreading, REST APIs, microservices & legacy JSP/JSF support.",
  "Spring Boot": "Primary backend framework powering enterprise microservices, AMS/Fleet modules, BSH Accounts & Medha XL Admin Portal.",
  "Spring Security": "Implements stateless JWT authentication, RBAC guards & secure coding practices across multi-company APIs.",
  "Spring MVC": "Structured controller/service/repository MVC layers for maintainable Java web applications.",
  Microservices: "Designed microservice-based REST APIs including the HTML-to-Excel Appian reporting plugin.",
  Python: "Backend APIs (FastAPI), Selenium browser automation & OpenAI LLM outreach scripts.",
  FastAPI: "High-speed Python backend services & API debugging for AMS and Fleet modules.",
  "SQL / MySQL": "Normalized relational schemas, query debugging & transactional reporting for production apps.",
  JDBC: "Direct JDBC-based MySQL persistence layer built in BSH Accounts (Nov 2025).",
  "JWT & RBAC": "End-to-end token issuance, validation, expiry debugging & role-based endpoint access.",
  Docker: "Containerized Spring Boot & FastAPI backend services for reliable, repeatable deployments.",
  AWS: "Cloud deployment & production support for Agency Management & Fleet Management systems.",
  Maven: "Build & dependency management for Java/Spring Boot apps and the Appian Excel plugin.",
  "Unit Testing": "Writes clean unit tests to keep production Java services reliable and maintainable.",
  Appian: "Built and integrated a Java/Spring Boot HTML-to-Excel converter plugin for Appian reporting.",
  "Sensible AI": "Automated 300+ insurance document types (ACORD forms, policy renewals) at 90–95% accuracy.",
  "LLMs & Prompts": "Structured SenseML queries & OpenAI prompts turning hours of manual extraction into seconds.",
  React: "Built live responsive booking sites & dashboards for NRK Travels and BSH Taxi Services.",
  "Tailwind CSS": "Utility-first responsive UI styling across client booking sites and admin portals.",
  Cashfree: "Live payment gateway integration with reliability checks for BSH Taxi Services.",
  SabPaisa: "End-to-end payment gateway integration for NRK Travels booking platform.",
  "WhatsApp API": "Automated trip assignment, start & cancellation WhatsApp alerts in production.",
  "Email Automation": "Automated event-driven email notifications for booking confirmation and trip lifecycle.",
  Git: "Daily branching, pull requests, and code reviews across enterprise and freelance repos.",
  GitHub: "Source hosting and version control for BSH Accounts, Medha XL & client repositories.",
  Postman: "REST API contract testing, JWT header debugging, and payload validation.",
  "Node.js": "JavaScript runtime & tooling used for frontend build workflows and API integrations.",
  "Express.js": "Lightweight REST API prototyping and middleware patterns.",
  HTML5: "Semantic, SEO-friendly markup for booking sites, admin portals, and table parsing.",
  CSS3: "Responsive grids, fluid layouts, and custom animations across all web apps.",
  JavaScript: "Interactive client logic, filtering, search, and API integration across all UIs.",
  Vite: "Fast dev/build tooling powering NRK Travels and this portfolio.",
  npm: "Dependency management and build scripting across React/Vite projects.",
  "OpenAI API": "LLM-powered personalized message generation in the LinkedIn AI Agent.",
  Selenium: "Browser automation with session persistence and rate limiting for LinkedIn AI Agent.",
};

const SKILL_KEYWORDS = {
  "Java (Core & Adv.)": ["java", "spring boot", "jsp", "jsf"],
  "Spring Boot": ["spring boot"],
  "Spring Security": ["spring security", "rbac", "jwt"],
  "Spring MVC": ["spring mvc", "spring boot"],
  Microservices: ["microservice", "spring boot"],
  Python: ["python", "fastapi"],
  FastAPI: ["fastapi"],
  "SQL / MySQL": ["sql", "mysql", "jdbc"],
  JDBC: ["jdbc", "mysql"],
  "JWT & RBAC": ["jwt", "rbac", "authentication"],
  "Node.js": ["node.js", "node"],
  "Express.js": ["express"],
  Docker: ["docker"],
  AWS: ["aws"],
  Maven: ["maven"],
  Git: ["git"],
  GitHub: ["github"],
  Postman: ["postman", "rest api"],
  "Unit Testing": ["unit test", "testing", "code review"],
  Appian: ["appian"],
  React: ["react"],
  JavaScript: ["javascript", "react"],
  "Tailwind CSS": ["tailwind"],
  Vite: ["vite"],
  HTML5: ["html"],
  CSS3: ["css", "tailwind"],
  "Sensible AI": ["sensible ai", "senseml"],
  "LLMs & Prompts": ["llm", "prompt", "senseml", "openai"],
  "OpenAI API": ["openai", "llm"],
  Selenium: ["selenium"],
  Cashfree: ["cashfree"],
  SabPaisa: ["sabpaisa"],
  "WhatsApp API": ["whatsapp"],
  "Email Automation": ["email notification", "email"],
  npm: ["vite", "react"],
};

function findUsages(skillName) {
  const keys = SKILL_KEYWORDS[skillName] || [skillName.toLowerCase()];

  const projects = PROJECTS.filter((p) => {
    const hay = [
      p.title,
      p.kind,
      p.description,
      p.impact,
      ...p.tags,
      ...(p.highlights || []),
    ]
      .join(" ")
      .toLowerCase();
    return keys.some((k) => hay.includes(k));
  });

  const experiences = EXPERIENCES.map((e) => {
    const allPoints = e.groups.flatMap((g) => g.points);
    const matchedPoints = allPoints.filter((pt) =>
      keys.some((k) => pt.toLowerCase().includes(k))
    );
    const hay = [e.role, e.company, ...e.skills, ...e.groups.flatMap((g) => [g.heading, ...g.points])]
      .join(" ")
      .toLowerCase();
    const isMatch = matchedPoints.length > 0 || keys.some((k) => hay.includes(k));
    return isMatch ? { ...e, matchedPoints: matchedPoints.slice(0, 3) } : null;
  }).filter(Boolean);

  return { projects, experiences };
}

const PILLARS = [
  {
    Icon: FaJava,
    color: "#F59E0B",
    badge: "Primary Stack",
    title: "Java & Spring Ecosystem",
    items: "Java 17 (Core & Adv.) · Spring Boot · Spring MVC · Spring Security · Microservices · JDBC · JSP/JSF",
  },
  {
    Icon: FaCloud,
    color: "#22D3EE",
    badge: "Production",
    title: "Security, Data & Cloud",
    items: "JWT · RBAC · SQL · MySQL · Docker · AWS · Maven · Git · Postman · Unit Testing",
  },
  {
    Icon: MdOutlineAutoAwesome,
    color: "#A78BFA",
    badge: "Bonus Edge",
    title: "AI, Python & Full-Stack",
    items: "Python · FastAPI · Sensible AI (300+ docs) · SenseML · React · Tailwind · SabPaisa · Cashfree",
  },
];

const levelLabel = (lvl) => (lvl >= 90 ? "Expert" : lvl >= 84 ? "Strong" : "Proficient");

export default function SkillsShowcase({ Reveal, onNavigate, onInspectProject }) {
  const categories = useMemo(() => ["All", ...TECH.map((g) => g.group)], []);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");
  const [selectedSkill, setSelectedSkill] = useState(TECH[0].items[0]);
  const [modalSkill, setModalSkill] = useState(null);

  const flatSkills = useMemo(() => TECH.flatMap((g) => g.items), []);

  const openSkillModal = (item) => {
    setSelectedSkill(item);
    setModalSkill(item);
  };

  const stepModalSkill = (delta) => {
    if (!modalSkill) return;
    const idx = flatSkills.findIndex((s) => s.name === modalSkill.name);
    if (idx === -1) return;
    const next = flatSkills[(idx + delta + flatSkills.length) % flatSkills.length];
    setSelectedSkill(next);
    setModalSkill(next);
  };

  const totalCount = useMemo(
    () => TECH.reduce((sum, g) => sum + g.items.length, 0),
    []
  );

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = filter === "All" ? TECH : TECH.filter((g) => g.group === filter);
    if (!q) return base;
    return base
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) ||
            item.tag.toLowerCase().includes(q) ||
            g.group.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [filter, query]);

  const shownCount = useMemo(
    () => visibleGroups.reduce((sum, g) => sum + g.items.length, 0),
    [visibleGroups]
  );

  const usages = useMemo(
    () => (selectedSkill ? findUsages(selectedSkill.name) : { projects: [], experiences: [] }),
    [selectedSkill]
  );

  return (
    <section id="skills" className="panel">
      <Reveal className="head" variant="clip">
        <div>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            04 · Highlighted Stack
          </span>
          <h2>Skills &amp; Technologies</h2>
          <p className="head-sub">
            Click any skill card to see exactly which roles and projects used it, switch between
            Grid and Matrix views, or search across {totalCount} tools.
          </p>
        </div>
        <div className="view-switch" role="group" aria-label="Skill layout view">
          <button
            type="button"
            className={`view-btn${view === "grid" ? " on" : ""}`}
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <FaThLarge aria-hidden="true" /> Grid
          </button>
          <button
            type="button"
            className={`view-btn${view === "compact" ? " on" : ""}`}
            aria-pressed={view === "compact"}
            onClick={() => setView("compact")}
          >
            <FaList aria-hidden="true" /> Matrix
          </button>
        </div>
      </Reveal>

      {/* Flagship 3-Column Stack Spotlight */}
      <div className="stack-pillars">
        {PILLARS.map(({ Icon, color, badge, title, items }, idx) => (
          <Reveal key={title} delay={idx * 60}>
            <TiltCard className="stack-pillar" style={{ "--c": color }}>
              <div className="sp-top">
                <span className="sp-ico" aria-hidden="true">
                  <Icon />
                </span>
                <span className="sp-badge mono">{badge}</span>
              </div>
              <h3>{title}</h3>
              <p className="mono">{items}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Interactive Selected Skill Detail Bar + Live Where-Used Links */}
      {selectedSkill && (
        <div className="skill-inspector" style={{ "--c": selectedSkill.color }} aria-live="polite">
          <div className="si-top-row">
            <div className="si-left">
              <span className="si-ico" aria-hidden="true">
                <selectedSkill.Icon />
              </span>
              <div>
                <div className="si-title-row">
                  <strong>{selectedSkill.name}</strong>
                  <span className="si-level mono">
                    {levelLabel(selectedSkill.level)} · {selectedSkill.level}%
                  </span>
                  <span className="si-tag mono">{selectedSkill.tag}</span>
                  {(usages.projects.length > 0 || usages.experiences.length > 0) && (
                    <span className="si-usage-count mono">
                      {usages.experiences.length} {usages.experiences.length === 1 ? "role" : "roles"} ·{" "}
                      {usages.projects.length} {usages.projects.length === 1 ? "project" : "projects"}
                    </span>
                  )}
                </div>
                <p>
                  {SKILL_CONTEXT[selectedSkill.name] ||
                    `Used in hands-on production and freelance engineering workflows (${selectedSkill.tag}).`}
                </p>
              </div>
            </div>
            <div className="si-meter" aria-hidden="true">
              <i style={{ width: `${selectedSkill.level}%` }} />
            </div>
          </div>

          <div className="si-usages">
            <div className="si-usage-group">
              <span className="si-usage-label mono">
                <FaBriefcase aria-hidden="true" /> Used in Experience:
              </span>
              {usages.experiences.length > 0 ? (
                usages.experiences.map((exp) => {
                  const shortCompany = exp.company.split("—")[0].trim();
                  return (
                    <button
                      key={exp.role}
                      type="button"
                      className="usage-pill exp"
                      onClick={() => onNavigate?.("experience")}
                    >
                      {shortCompany} <FaArrowRight aria-hidden="true" />
                    </button>
                  );
                })
              ) : (
                <span className="usage-none mono">Daily dev &amp; QA workflow</span>
              )}
            </div>

            <div className="si-usage-group">
              <span className="si-usage-label mono">
                <FaFolderOpen aria-hidden="true" /> Used in Projects:
              </span>
              {usages.projects.length > 0 ? (
                usages.projects.map((p) => (
                  <button
                    key={p.title}
                    type="button"
                    className="usage-pill proj"
                    onClick={() => onInspectProject?.(p)}
                  >
                    {p.title} <FaArrowRight aria-hidden="true" />
                  </button>
                ))
              ) : (
                <span className="usage-none mono">Applied across production deployments</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search + Category Filters */}
      <div className="controls-bar">
        <div className="filter-row" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? totalCount
                : TECH.find((g) => g.group === cat)?.items.length || 0;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-pill${filter === cat ? " active" : ""}`}
                onClick={() => setFilter(cat)}
              >
                {cat} <span className="pill-count mono">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-search">
          <FaSearch aria-hidden="true" />
          <label htmlFor="skill-search-input" className="visually-hidden">
            Search skills
          </label>
          <input
            id="skill-search-input"
            type="search"
            placeholder="Find skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setQuery("")}
              aria-label="Clear skill search"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      <p className="results-meta mono">
        Showing {shownCount} of {totalCount} technologies
      </p>

      <div className="tech-groups">
        {visibleGroups.length === 0 ? (
          <div className="empty-state">
            <p>No skills matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="btn glass sm"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          visibleGroups.map((g) => (
            <Reveal key={g.group} className="tech-group">
              <div className="tech-group-head">
                <h3>{g.group}</h3>
                <span className="group-badge mono">{g.badge}</span>
                <span className="group-line" aria-hidden="true" />
                <span className="group-count mono">{g.items.length} tools</span>
              </div>

              {view === "grid" ? (
                <div className="tech-grid">
                  {g.items.map((item) => {
                    const { name, Icon, color, level, tag } = item;
                    const active = selectedSkill?.name === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        className={`tech-tile${active ? " selected" : ""}`}
                        style={{ "--c": color, "--lvl": `${level}%` }}
                        onClick={() => openSkillModal(item)}
                        aria-pressed={active}
                      >
                        <div className="tech-tile-top">
                          <span className="tech-ico" aria-hidden="true">
                            <Icon />
                          </span>
                          <span className="tech-tag mono">{tag}</span>
                        </div>
                        <div className="tech-info">
                          <span className="tech-name">{name}</span>
                          <span className="tech-pct mono">{level}%</span>
                        </div>
                        <div className="skill-bar" aria-hidden="true">
                          <i />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="matrix-grid">
                  {g.items.map((item) => {
                    const { name, Icon, color, level } = item;
                    const active = selectedSkill?.name === name;
                    return (
                      <button
                        key={name}
                        type="button"
                        className={`matrix-row${active ? " selected" : ""}`}
                        style={{ "--c": color, "--lvl": `${level}%` }}
                        onClick={() => openSkillModal(item)}
                      >
                        <span className="matrix-ico" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="tech-name">{name}</span>
                        <span className="matrix-bar" aria-hidden="true">
                          <i />
                        </span>
                        <span className="tech-pct mono">{level}%</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </Reveal>
          ))
        )}

        <Reveal className="tech-group concepts-band">
          <div className="tech-group-head">
            <h3>Core Concepts &amp; Engineering Practices</h3>
            <span className="group-line" aria-hidden="true" />
            <span className="group-count mono">{CONCEPTS.length} practices</span>
          </div>
          <div className="concepts-cloud">
            {CONCEPTS.map((c) => (
              <span key={c} className="concept-pill">
                <FaCheckCircle aria-hidden="true" /> {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
      <SkillDetailModal
        skill={modalSkill}
        context={
          modalSkill
            ? SKILL_CONTEXT[modalSkill.name] ||
              `Used in hands-on production and freelance engineering workflows (${modalSkill.tag}).`
            : ""
        }
        usages={modalSkill ? findUsages(modalSkill.name) : { projects: [], experiences: [] }}
        onClose={() => setModalSkill(null)}
        onPrev={() => stepModalSkill(-1)}
        onNext={() => stepModalSkill(1)}
        onGoExperience={() => onNavigate?.("experience")}
        onInspectProject={(p) => onInspectProject?.(p)}
      />
    </section>
  );
}
