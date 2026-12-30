import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import {
  FaArrowRight, FaArrowUp, FaBars, FaBriefcase, FaCertificate, FaCheck, FaCode, FaCopy,
  FaDownload, FaEnvelope, FaExternalLinkAlt, FaGithub, FaGraduationCap, FaHome, FaLinkedin,
  FaMapMarkerAlt, FaMoon, FaPaperPlane, FaPause, FaPhone, FaPlay, FaProjectDiagram, FaPython,
  FaSearch, FaSun, FaTimes, FaWhatsapp,
} from "react-icons/fa";
import { FaJava } from "react-icons/fa";
import { MdOutlineAutoAwesome } from "react-icons/md";
import { SiReact } from "react-icons/si";
import {
  CERTS, CONCEPTS, EDUCATION, EMAIL, EXPERIENCES, GITHUB_URL, IMPACT_PILLARS,
  LINKEDIN_URL, LOCATION, MARQUEE_ITEMS, NAV, PHONE, PHONE_HREF, PROJECTS,
  PROJECT_FILTERS, RESUME_SUMMARY, RESUME_URL, ROLES, SERVICES, STATS, STEPS, TECH,
  WHATSAPP_HREF,
} from "./data/portfolioData";
import NeuralCanvas from "./components/NeuralCanvas";
import TiltCard from "./components/TiltCard";
import BentoShowcase from "./components/BentoShowcase";
import PromptPlayground from "./components/PromptPlayground";
import SkillsShowcase from "./components/SkillsShowcase";
import SdlcFlow from "./components/SdlcFlow";
import InteractiveCursor from "./components/InteractiveCursor";
import PreviewModal, { BrowserFrame, Shot } from "./components/PreviewModal";
import useSmoothScroll from "./hooks/useSmoothScroll";
import FleetMock from "./components/FleetMock";
import CommandPalette from "./components/CommandPalette";
import ResumeModal from "./components/ResumeModal";

const go = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
};

// ── Reusable Primitives ─────────────────────────────────────────────────────
function TypedText({ strings, paused }) {
  const [text, setText] = useState(strings[0]);
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced) {
      setText(strings[0]);
      return;
    }

    const full = strings[i];
    let delay = del ? 34 : 72;
    if (!del && text === full) delay = 1750;
    const t = setTimeout(() => {
      if (!del && text === full) setDel(true);
      else if (del && text === "") {
        setDel(false);
        setI((prev) => (prev + 1) % strings.length);
      } else {
        setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, del, i, strings, paused]);

  return <span className="typed-text">{text}</span>;
}

// Track global scroll direction so scroll-up and scroll-down reveals animate naturally
let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
let scrollDirection = "down";
if (typeof window !== "undefined") {
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY) > 2) {
        scrollDirection = y > lastScrollY ? "down" : "up";
        lastScrollY = y;
      }
    },
    { passive: true }
  );
}

function Reveal({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  variant = "pop",
  ...rest
}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [dir, setDir] = useState("down");

  useEffect(() => {
    const el = ref.current;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDir(scrollDirection);
          setShown(true);
        } else {
          // Reset only once fully outside the viewport so scrolling back up re-opens with action
          const r = entry.boundingClientRect;
          if (r.top > window.innerHeight * 0.96 || r.bottom < window.innerHeight * 0.04) {
            setDir(r.top > 0 ? "down" : "up");
            setShown(false);
          }
        }
      },
      { threshold: 0.04, rootMargin: "20px 0px 20px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-dir={dir}
      data-variant={variant}
      className={`reveal ${shown ? "in" : ""} ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SectionHead({ eyebrow, title, sub, action }) {
  return (
    <Reveal className="head" variant="clip">
      <div>
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2>{title}</h2>
        {sub && <p className="head-sub">{sub}</p>}
      </div>
      {action}
    </Reveal>
  );
}

function AnimatedStat({ value, label, detail }) {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  const target = match ? parseFloat(match[1]) : null;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    if (target === null) return;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setDisplay(value);
      return;
    }
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 950;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const cur = (eased * target).toFixed(decimals);
          setDisplay(`${cur}${suffix}`);
          if (p < 1) rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [target, decimals, suffix, value]);

  return (
    <TiltCard className="stat-card">
      <strong ref={ref} className="grad-text">
        {display}
      </strong>
      <span className="stat-label">{label}</span>
      <small>{detail}</small>
    </TiltCard>
  );
}

// ── Header / Navigation ─────────────────────────────────────────────────────
function Nav({
  active,
  scrolled,
  navHidden,
  theme,
  onToggleTheme,
  motionPaused,
  onToggleMotion,
  onOpenCmd,
}) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const click = (id) => {
    setOpen(false);
    go(id);
  };

  return (
    <header className={`nav-shell${scrolled ? " scrolled" : ""}${navHidden && !open ? " tucked" : ""}`}>
      <nav ref={navRef} className="nav" aria-label="Primary">
        <button type="button" className="brand" onClick={() => click("home")} aria-label="Mahesh Adhapureddy home">
          <span className="brand-mark" aria-hidden="true">
            M
          </span>
          <span className="brand-text">
            <strong>Mahesh</strong>
            <small>Java Developer</small>
          </span>
        </button>

        <ul className="nav-links">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <button
                type="button"
                className={active === id ? "on" : ""}
                aria-current={active === id ? "location" : undefined}
                onClick={() => click(id)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-controls">
          <button
            type="button"
            className="cmd-trigger mono"
            onClick={onOpenCmd}
            aria-label="Open command palette"
          >
            <FaSearch aria-hidden="true" />
            <span className="cmd-k">Ctrl K</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleMotion}
            aria-label={motionPaused ? "Play background animations" : "Pause background animations"}
            title={motionPaused ? "Play animations" : "Pause animations"}
          >
            {motionPaused ? <FaPlay /> : <FaPause />}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <button type="button" className="nav-cta" onClick={() => click("contact")}>
            Let&apos;s Talk <FaArrowRight aria-hidden="true" />
          </button>

          <button
            type="button"
            className="menu-btn"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <div className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
          {NAV.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`mobile-link ${active === id ? "on" : ""}`}
              onClick={() => click(id)}
            >
              {label}
            </button>
          ))}
          <div className="mobile-actions">
            <button type="button" className="btn glass sm wide" onClick={() => { setOpen(false); onOpenCmd(); }}>
              <FaSearch /> Search / Actions
            </button>
            <a className="btn primary sm wide" href={RESUME_URL} download onClick={() => setOpen(false)}>
              <FaDownload /> Resume
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

// ── Hero Banner ─────────────────────────────────────────────────────────────
function Hero({ motionPaused, onCopyEmail, onCopyPhone, onOpenResume }) {
  return (
    <section id="home" className="hero panel">
      <div className="hero-beam" aria-hidden="true" />
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-copy">
        <div className="hero-badges hero-anim d1">
          <span className="status-pill">
            <i aria-hidden="true" /> Open to Java Developer Roles · Hyderabad
          </span>
          <span className="mono version-pill">JAVA · SPRING BOOT · MICROSERVICES</span>
        </div>

        <h1 id="main-content" tabIndex={-1} className="hero-anim d2">
          Adhapureddy
          <br />
          <span className="shimmer-name">Mahesh</span>
        </h1>

        <h2 className="hero-role hero-anim d3">
          <TypedText strings={ROLES} paused={motionPaused} />
          <span className="caret" aria-hidden="true" />
        </h2>

        <p className="lead hero-anim d3">
          Java Developer with 1.5 years of production experience building{" "}
          <strong>Spring Boot microservices, REST APIs, and Spring Security (JWT/RBAC)</strong>{" "}
          systems alongside <strong>Python (FastAPI), SQL, Docker, and AWS</strong> — plus{" "}
          <strong>AI document automation</strong> (Sensible AI, SenseML) at 90–95% accuracy.
        </p>

        <div className="btn-row hero-anim d4">
          <button type="button" className="btn primary" onClick={() => go("projects")}>
            Explore Work <FaArrowRight aria-hidden="true" />
          </button>
          <button type="button" className="btn glass" onClick={onOpenResume}>
            <MdOutlineAutoAwesome aria-hidden="true" /> Quick Resume
          </button>
          <a className="btn ghost" href={RESUME_URL} download>
            Download CV <FaDownload aria-hidden="true" />
          </a>
        </div>

        <div className="hero-kpis hero-anim d4" aria-label="Key career highlights">
          <div>
            <strong className="grad-text">Core + Adv.</strong>
            <span>Java &amp; Spring Boot</span>
          </div>
          <div>
            <strong className="grad-text">1.5 Yrs</strong>
            <span>Production Microservices</span>
          </div>
          <div>
            <strong className="grad-text">JWT · RBAC</strong>
            <span>Spring Security + SQL</span>
          </div>
          <div>
            <strong className="grad-text">5 Live</strong>
            <span>Docker · AWS &amp; Web</span>
          </div>
        </div>

        <div className="hero-quick hero-anim d4">
          <button type="button" className="copy-email-chip mono" onClick={onCopyEmail}>
            <FaCopy aria-hidden="true" /> {EMAIL}
          </button>
          <button type="button" className="copy-email-chip mono" onClick={onCopyPhone}>
            <FaPhone aria-hidden="true" /> {PHONE}
          </button>
          <div className="hero-socials">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <FaGithub />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <FaLinkedin />
            </a>
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Mahesh">
              <FaWhatsapp />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Send email">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div className="trusted">
          <small className="mono">SHIPPED PRODUCTION WORK FOR</small>
          <div>
            <span>Tech Tammina LLC</span>
            <span>NRK Travels</span>
            <span>BSH Taxi</span>
            <span>Medha XL</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="portrait-wrap">
          <div className="halo-ring" aria-hidden="true" />
          <TiltCard tilt maxTilt={3.5} className="id-card glow-border">
            <div className="id-card-inner">
              <div className="id-card-top mono">
                <span className="id-live">
                  <i aria-hidden="true" /> HYD · 17.38° N
                </span>
                <span className="id-role-tag">JAVA DEV</span>
              </div>

              <div className="photo-frame">
                <span className="corner tl" aria-hidden="true" />
                <span className="corner tr" aria-hidden="true" />
                <img src="/mahesh-photo.jpg" alt="Portrait of Adhapureddy Mahesh" />
                <div className="photo-caption">
                  <strong>Adhapureddy Mahesh</strong>
                  <span className="mono">Spring Boot · Microservices · AWS</span>
                </div>
              </div>

              <div className="id-card-stats">
                <div className="id-stat">
                  <strong className="gold-num">1.5</strong>
                  <span>
                    Yrs Production
                    <br />
                    Java &amp; Python
                  </span>
                </div>
                <div className="id-divider" aria-hidden="true" />
                <div className="id-stat spark">
                  <div className="impact-head">
                    <small>SenseML</small>
                    <span className="mono live-tag">300+ docs</span>
                  </div>
                  <strong className="grad-text">90–95%</strong>
                  <svg viewBox="0 0 120 24" aria-hidden="true">
                    <defs>
                      <linearGradient id="sparkGrad" x1="0" x2="1">
                        <stop offset="0" stopColor="#8b5cf6" />
                        <stop offset="0.55" stopColor="#22d3ee" />
                        <stop offset="1" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2 20 C16 18 24 12 38 14 S62 7 76 9 99 4 118 3"
                      fill="none"
                      stroke="url(#sparkGrad)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Clickable core stack quick-jump pills */}
        <div className="hero-chip-row" aria-label="Core stack quick links">
          <button type="button" className="orbit-chip c-ai" onClick={() => go("skills")}>
            <FaJava aria-hidden="true" /> Java 17
          </button>
          <button type="button" className="orbit-chip c-java" onClick={() => go("skills")}>
            <MdOutlineAutoAwesome aria-hidden="true" /> Spring Boot
          </button>
          <button type="button" className="orbit-chip c-py" onClick={() => go("skills")}>
            <FaPython aria-hidden="true" /> FastAPI
          </button>
          <button type="button" className="orbit-chip c-react" onClick={() => go("skills")}>
            <SiReact aria-hidden="true" /> Docker · AWS
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Marquee Capability Banner ───────────────────────────────────────────────
function MarqueeBanner({ paused, onToggle }) {
  return (
    <div className={`marquee-shell${paused ? " paused" : ""}`} aria-label="Core capabilities ticker">
      <div className="marquee-track">
        <div className="marquee-group">
          {MARQUEE_ITEMS.map((item) => (
            <span key={`a-${item}`} className="marquee-item">
              <MdOutlineAutoAwesome aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
        <div className="marquee-group" aria-hidden="true">
          {MARQUEE_ITEMS.map((item) => (
            <span key={`b-${item}`} className="marquee-item">
              <MdOutlineAutoAwesome />
              {item}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="marquee-toggle"
        onClick={onToggle}
        aria-label={paused ? "Play capabilities banner" : "Pause capabilities banner"}
        title={paused ? "Play banner" : "Pause banner"}
      >
        {paused ? <FaPlay /> : <FaPause />}
      </button>
    </div>
  );
}

// ── AI Lab Section ──────────────────────────────────────────────────────────
function AiLab({ onToast }) {
  return (
    <section id="prompt-lab" className="panel lab-panel">
      <SectionHead
        eyebrow="01 · Interactive Java & Engineering Lab"
        title="Microservices Flow, Resume Q&A & AI Demo"
        sub="Explore how I architect Java/Spring Boot microservices with JWT/RBAC, query my profile, or test the bonus SenseML extraction pipeline."
      />
      <Reveal delay={90}>
        <PromptPlayground onNavigate={go} onToast={onToast} />
      </Reveal>
    </section>
  );
}

// ── Recruiter Impact Pillars ────────────────────────────────────────────────
function ImpactPillars() {
  return (
    <section className="pillars-band" aria-label="Key engineering strengths">
      {IMPACT_PILLARS.map(({ Icon, color, title, metric, text }, idx) => (
        <Reveal key={title} delay={idx * 70}>
          <TiltCard tilt maxTilt={4} className="card pillar-card" style={{ "--c": color }}>
            <div className="pillar-top">
              <span className="svc-ico" aria-hidden="true">
                <Icon />
              </span>
              <span className="mono pillar-metric">{metric}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </TiltCard>
        </Reveal>
      ))}
    </section>
  );
}

// ── About ───────────────────────────────────────────────────────────────────
function About({ onCopySummary }) {
  return (
    <section id="about" className="panel about">
      <Reveal>
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          02 · Executive Summary
        </span>
        <h2>
          Production-grade Java backends &amp; <span className="grad-text">AI-first velocity</span>
        </h2>
        <div className="stat-row">
          {STATS.map((s) => (
            <AnimatedStat key={s.label} {...s} />
          ))}
        </div>
      </Reveal>
      <Reveal delay={120} className="about-text">
        <p>{RESUME_SUMMARY}</p>
        <p>
          At <strong>Tech Tammina LLC</strong>, I build and support{" "}
          <strong>Spring Boot microservices, JWT/RBAC security, unit tests, and legacy JSP/JSF modules</strong>,
          shipped an <strong>HTML to Excel Appian plugin</strong>, and automated insurance document
          extraction with <strong>Sensible AI &amp; SenseML</strong> at{" "}
          <strong>90–95% accuracy</strong> across 300+ document types.
        </p>
        <p>
          As a freelance full-stack engineer for <strong>NRK Travels</strong> and{" "}
          <strong>BSH Taxi Services</strong>, I own the entire lifecycle — stakeholder requirements,
          React storefronts, MySQL, SabPaisa &amp; Cashfree gateways, automated WhatsApp/email
          notifications, SEO, and deployment.
        </p>
        <div className="btn-row">
          <a className="btn primary sm" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            View Resume PDF <FaArrowRight aria-hidden="true" />
          </a>
          <button type="button" className="btn glass sm" onClick={onCopySummary}>
            <FaCopy aria-hidden="true" /> Copy Summary
          </button>
          <button type="button" className="btn ghost sm" onClick={() => go("contact")}>
            Hire / Contact
          </button>
        </div>
      </Reveal>
    </section>
  );
}

// ── Services ────────────────────────────────────────────────────────────────
function Services() {
  return (
    <section id="services" className="panel">
      <SectionHead
        eyebrow="03 · What I deliver"
        title="Capabilities & Services"
        sub="Combining prompt engineering precision with production backend discipline."
      />
      <div className="grid-4">
        {SERVICES.map(({ Icon, color, metric, metricLabel, title, text }, n) => (
          <Reveal key={title} delay={n * 70}>
            <TiltCard tilt maxTilt={5} className="card service" style={{ "--c": color }}>
              <div className="svc-top">
                <span className="svc-ico" aria-hidden="true">
                  <Icon />
                </span>
                <div className="svc-metric mono">
                  <strong>{metric}</strong>
                  <small>{metricLabel}</small>
                </div>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── Skills ──────────────────────────────────────────────────────────────────
function Skills() {
  const categories = useMemo(() => ["All", ...TECH.map((g) => g.group)], []);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = filter === "All" ? TECH : TECH.filter((g) => g.group === filter);
    if (!q) return base;
    return base
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            item.name.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [filter, query]);

  return (
    <section id="skills" className="panel">
      <SectionHead
        eyebrow="04 · Highlighted Stack"
        title="Skills & Technologies"
        sub="Filter by category or search any technology (e.g. Spring Boot, JWT, Docker, AWS, SenseML)."
      />

      <div className="controls-bar">
        <div className="filter-row" role="tablist" aria-label="Skill categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-pill${filter === cat ? " active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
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

      <div className="tech-groups">
        {visibleGroups.length === 0 ? (
          <div className="empty-state">
            <p>No skills matched &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="btn glass sm"
              onClick={() => { setQuery(""); setFilter("All"); }}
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
              </div>
              <div className={`tech-grid${g.group === "AI & Automation" ? " flagship-grid" : ""}`}>
                {g.items.map(({ name, Icon, color, level, tag }) => (
                  <TiltCard
                    key={name}
                    className="tech-tile"
                    style={{ "--c": color, "--lvl": `${level}%` }}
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
                  </TiltCard>
                ))}
              </div>
            </Reveal>
          ))
        )}

        <Reveal className="tech-group concepts-band">
          <div className="tech-group-head">
            <h3>Core Concepts &amp; Engineering Foundations</h3>
          </div>
          <div className="chips">
            {CONCEPTS.map((c) => (
              <span key={c} className="chip glowing-chip">
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── Projects ────────────────────────────────────────────────────────────────
function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = filter === "All" || p.category === filter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.kind.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <section id="projects" className="panel">
      <SectionHead
        eyebrow="05 · Featured Portfolio"
        title="Selected Work"
        sub="Search by tech (Spring Boot, JWT, React, SabPaisa, OpenAI) or click any card to inspect its live preview & case study."
        action={
          <a className="btn glass sm" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            All on GitHub <FaArrowRight aria-hidden="true" />
          </a>
        }
      />

      <div className="controls-bar">
        <div className="filter-row" role="tablist" aria-label="Project categories">
          {PROJECT_FILTERS.map((cat) => {
            const count = cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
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
          <label htmlFor="project-search-input" className="visually-hidden">
            Search projects by name or technology
          </label>
          <input
            id="project-search-input"
            type="search"
            placeholder="Search projects or tech…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setQuery("")}
              aria-label="Clear project search"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      <p className="results-meta mono" aria-live="polite">
        Showing {visibleProjects.length} of {PROJECTS.length} projects
      </p>

      {visibleProjects.length === 0 ? (
        <div className="empty-state">
          <p>No projects matched &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="btn glass sm"
            onClick={() => { setQuery(""); setFilter("All"); }}
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="projects-grid">
          {visibleProjects.map((p, n) => (
            <Reveal
              key={p.title}
              delay={(n % 3) * 60}
              className={`project-wrap${p.featured && filter === "All" && !query ? " featured-slot" : ""}`}
            >
              <TiltCard tilt maxTilt={3.5} className="card project" style={{ "--p-accent": p.accent }}>
                <button
                  type="button"
                  className="thumb has-shot"
                  onClick={() => setSelected(p)}
                  aria-label={`Inspect ${p.title} ${p.preview ? "interface preview" : "case study"}`}
                  style={{ background: `linear-gradient(135deg, ${p.grad[0]}, ${p.grad[1]})` }}
                >
                  {p.featured && <span className="featured-badge mono">★ Featured</span>}
                {p.preview && (
                  <span className="live-dot-badge mono" aria-label="Live in production">
                    <i aria-hidden="true" /> Live
                  </span>
                )}
                  <BrowserFrame p={p}>
                    {p.mock === "fleet" ? (
                      <Shot p={p} auto={false} fallback={<FleetMock />} />
                    ) : p.preview ? (
                      <>
                        <div className="mock-body fallback">
                          <div className="mock-icons" aria-hidden="true">
                            {p.Icons.map((I, k) => (
                              <I key={k} />
                            ))}
                          </div>
                          <b />
                          <b className="s" />
                        </div>
                        <Shot p={p} />
                      </>
                    ) : (
                      <div className="internal-mock">
                        <div className="mock-icons" aria-hidden="true">
                          {p.Icons.map((I, k) => (
                            <I key={k} />
                          ))}
                        </div>
                        <span className="mono internal-label">{p.impact}</span>
                        <div className="mock-lines" aria-hidden="true">
                          <i />
                          <i className="m" />
                          <i className="s" />
                        </div>
                      </div>
                    )}
                  </BrowserFrame>
                  <span className="view-badge">
                    {p.preview ? "View interface" : "Open case study"}
                  </span>
                </button>

                <div className="project-body">
                  <div className="project-top">
                    <div>
                      <small className="mono project-kind">
                        {p.kind}
                        {p.date ? ` · ${p.date}` : ""}
                      </small>
                      <h3>{p.title}</h3>
                    </div>
                    {p.links[0] ? (
                      <a
                        className="round-btn"
                        href={p.links[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} — ${p.links[0].label}`}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="round-btn"
                        onClick={() => setSelected(p)}
                        aria-label={`Open ${p.title} case study`}
                      >
                        <FaArrowRight />
                      </button>
                    )}
                  </div>

                  <p className="project-desc">{p.description}</p>
                  <div className="impact-line mono">{p.impact}</div>

                  <div className="chips">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="plinks">
                    <button type="button" className="link-btn" onClick={() => setSelected(p)}>
                      Case Study <FaArrowRight aria-hidden="true" />
                    </button>
                    {p.links.map((l) => (
                      <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">
                        {l.label} <FaExternalLinkAlt aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      )}

      <PreviewModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

// ── Process Pipeline ────────────────────────────────────────────────────────
function Process() {
  return (
    <section id="process" className="panel">
      <SectionHead
        eyebrow="06 · Engineering Workflow"
        title="How I Ship Reliable AI & Web Systems"
      />
      <div className="steps">
        <div className="steps-beam" aria-hidden="true" />
        {STEPS.map((step, n) => (
          <Reveal key={step.num} delay={n * 70}>
            <TiltCard className="card step">
              <span className="step-no mono">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── Experience ──────────────────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" className="panel">
      <SectionHead
        eyebrow="07 · Career Journey"
        title="Experience"
        sub="Production engineering roles and client platforms shipped end to end."
      />
      <div className="timeline">
        {EXPERIENCES.map((e, idx) => (
          <Reveal key={e.role} variant={idx % 2 === 0 ? "left" : "right"} delay={idx * 90} className="tl-item">
            <span className="tl-dot" aria-hidden="true">
              <FaBriefcase />
            </span>
            <TiltCard className="card tl-card">
              <div className="tl-top">
                <div>
                  <h3>{e.role}</h3>
                  <h4>{e.company}</h4>
                </div>
                <div className="tl-badges">
                  <span className="pill mono">{e.duration}</span>
                  {e.current && (
                    <span className="pill live">
                      <i aria-hidden="true" /> Currently active
                    </span>
                  )}
                </div>
              </div>
              {idx === 0 && (
                <div className="tl-kpis mono">
                  <span><strong>300+</strong> Doc Types</span>
                  <span><strong>90–95%</strong> Accuracy</span>
                  <span><strong>Hrs → Sec</strong> Speedup</span>
                  <span><strong>Docker · AWS</strong> Prod</span>
                </div>
              )}
              {e.groups.map((g, gi) => (
                <div key={gi} className={`tl-group${gi > 0 ? " divided" : ""}`}>
                  {g.heading && (
                    <h5 className="tl-subhead">
                      <span className="tl-sub-idx mono">0{gi + 1}</span>
                      {g.heading}
                    </h5>
                  )}
                  <ul>
                    {g.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="chips">
                {e.skills.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── Education & Certifications ──────────────────────────────────────────────
function Education() {
  return (
    <section id="education" className="panel">
      <SectionHead eyebrow="08 · Credentials" title="Education & Certifications" />
      <div className="grid-2">
        <div>
          <h3 className="sub-h mono">Education</h3>
          {EDUCATION.map((e) => (
            <Reveal key={e.title}>
              <TiltCard className="card edu">
                <span className="edu-ico" aria-hidden="true">
                  <FaGraduationCap />
                </span>
                <div>
                  <h4>{e.title}</h4>
                  <p>{e.school}</p>
                  <small className="mono">{e.meta}</small>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <div>
          <h3 className="sub-h mono">Certifications</h3>
          {CERTS.map((c) => (
            <Reveal key={c.name}>
              <TiltCard className="card edu">
                <span className="edu-ico cert" aria-hidden="true">
                  <FaCertificate />
                </span>
                <div>
                  <h4>{c.name}</h4>
                  <p>{c.issuer}</p>
                  <small className="mono">{c.year}</small>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ─────────────────────────────────────────────────────────────────
function Contact({ onCopyEmail, onCopyPhone, copied, copiedPhone, onToast }) {
  const projectTypes = [
    "Java Developer Role",
    "Spring Boot / Microservices",
    "Full-Stack Web App",
    "AI Automation",
    "Freelance Build",
  ];
  const [f, setF] = useState({ name: "", email: "", project: projectTypes[0], message: "" });
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"
  const [lastDraft, setLastDraft] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const set = (k) => (e) => setF((prev) => ({ ...prev, [k]: e.target.value }));

  const buildUrls = (draft) => {
    const subject = `${draft.project} enquiry from ${draft.name}`;
    const body = `${draft.message}\n\n— ${draft.name} (${draft.email})`;
    const encS = encodeURIComponent(subject);
    const encB = encodeURIComponent(body);
    return {
      subject,
      body,
      mailto: `mailto:${EMAIL}?subject=${encS}&body=${encB}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encS}&body=${encB}`,
      whatsapp: `${WHATSAPP_HREF}?text=${encodeURIComponent(`Hi Mahesh,\n\nTopic: ${draft.project}\nName: ${draft.name}\nEmail: ${draft.email}\n\n${draft.message}`)}`,
    };
  };

  const submit = async (e) => {
    e.preventDefault();
    const trimmed = {
      name: f.name.trim(),
      email: f.email.trim(),
      project: f.project,
      message: f.message.trim(),
    };
    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    setErrorMsg("");
    setLastDraft(trimmed);
    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmed.name,
          email: trimmed.email,
          _subject: `[Portfolio] ${trimmed.project} from ${trimmed.name}`,
          _replyto: trimmed.email,
          topic: trimmed.project,
          message: trimmed.message,
          _captcha: "false",
          _template: "table",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false") {
        throw new Error(data.message || "Email relay could not deliver right now.");
      }

      setStatus("sent");
      setF({ name: "", email: "", project: projectTypes[0], message: "" });
      onToast?.("Message sent successfully to Mahesh!");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err?.message || "Direct send failed — use Gmail, WhatsApp, or Copy Draft below."
      );
      onToast?.("Use Gmail or WhatsApp below to send instantly.");
    }
  };

  const copyDraft = async () => {
    const src = lastDraft || f;
    const { subject, body } = buildUrls(src);
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      onToast?.("Message draft copied to clipboard");
    } catch {
      onToast?.(`Email: ${EMAIL}`);
    }
  };

  const activeDraft = lastDraft || f;
  const urls = buildUrls(activeDraft);

  return (
    <section id="contact" className="panel contact">
      <Reveal className="contact-info">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          09 · Direct Recruiter & Client Contact
        </span>
        <h2>
          Ready to ship Java, APIs &amp; AI?
          <br />
          <span className="grad-text">Let&apos;s connect.</span>
        </h2>
        <p className="contact-lead">
          Open to full-time Java / Backend / Full-Stack / AI Engineer roles and end-to-end
          freelance web or automation projects.
        </p>

        <div className="contact-rows">
          <button type="button" className="c-row copy-row" onClick={onCopyEmail}>
            <span aria-hidden="true">{copied ? <FaCheck /> : <FaEnvelope />}</span>
            <strong>{EMAIL}</strong>
            <em className="mono">{copied ? "Copied!" : "Copy"}</em>
          </button>
          <button type="button" className="c-row copy-row" onClick={onCopyPhone}>
            <span aria-hidden="true">{copiedPhone ? <FaCheck /> : <FaPhone />}</span>
            <strong>{PHONE}</strong>
            <em className="mono">{copiedPhone ? "Copied!" : "Copy"}</em>
          </button>
          <a className="c-row" href={PHONE_HREF}>
            <span aria-hidden="true">
              <FaPhone />
            </span>
            <strong>Call Directly</strong>
            <FaExternalLinkAlt className="row-arrow" aria-hidden="true" />
          </a>
          <a className="c-row" href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">
              <FaWhatsapp />
            </span>
            <strong>WhatsApp · Quick Reply</strong>
            <FaExternalLinkAlt className="row-arrow" aria-hidden="true" />
          </a>
          <a className="c-row" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">
              <FaLinkedin />
            </span>
            <strong>LinkedIn · adhapureddymahesh1216</strong>
            <FaExternalLinkAlt className="row-arrow" aria-hidden="true" />
          </a>
          <a className="c-row" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">
              <FaGithub />
            </span>
            <strong>GitHub · @Mahesh0227</strong>
            <FaExternalLinkAlt className="row-arrow" aria-hidden="true" />
          </a>
          <div className="c-row static">
            <span aria-hidden="true">
              <FaMapMarkerAlt />
            </span>
            <strong>{LOCATION} (IST · Remote OK)</strong>
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <form className="form card" onSubmit={submit}>
          <div className="form-status-bar mono">
            <span className="fs-dot" aria-hidden="true" />
            <span>Available for Java Developer &amp; freelance builds · Fast response</span>
          </div>
          <div className="form-chip-group" role="group" aria-label="Select enquiry topic">
            {projectTypes.map((type) => (
              <button
                key={type}
                type="button"
                className={`topic-pill${f.project === type ? " on" : ""}`}
                onClick={() => setF((prev) => ({ ...prev, project: type }))}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="f-row">
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                required
                placeholder="Your name"
                value={f.name}
                onChange={set("name")}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                required
                type="email"
                placeholder="you@company.com"
                value={f.email}
                onChange={set("email")}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              required
              rows={5}
              placeholder="Tell me about the role, project scope, or automation goal…"
              value={f.message}
              onChange={set("message")}
            />
          </div>

          <div className="form-submit-row">
            <button
              className="btn primary"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send Message"}{" "}
              <FaPaperPlane aria-hidden="true" />
            </button>
            <a
              className="btn glass"
              href={urls.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </div>

          {errorMsg && status !== "error" && (
            <p className="form-error" role="alert">
              {errorMsg}
            </p>
          )}

          {status === "sent" && (
            <div className="form-feedback success" role="status">
              <div className="ff-head">
                <FaCheck aria-hidden="true" />
                <strong>Message sent successfully!</strong>
              </div>
              <p>Thanks for reaching out — Mahesh will reply to {lastDraft?.email} soon.</p>
              <div className="ff-actions">
                <button type="button" onClick={() => setStatus("idle")}>
                  Send another
                </button>
                <a href={urls.whatsapp} target="_blank" rel="noopener noreferrer">
                  Follow up on WhatsApp
                </a>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="form-feedback warn" role="alert">
              <div className="ff-head">
                <strong>Direct send unavailable right now</strong>
              </div>
              <p>{errorMsg}</p>
              <div className="ff-actions">
                <a href={urls.gmail} target="_blank" rel="noopener noreferrer">
                  Open Gmail
                </a>
                <a href={urls.whatsapp} target="_blank" rel="noopener noreferrer">
                  Send via WhatsApp
                </a>
                <a href={urls.mailto}>Mail App</a>
                <button type="button" onClick={copyDraft}>
                  Copy Draft
                </button>
              </div>
            </div>
          )}
        </form>
      </Reveal>
    </section>
  );
}

// ── Floating Quick Dock ─────────────────────────────────────────────────────
function FloatingDock({ visible, progress, onOpenCmd, theme, onToggleTheme, motionPaused, onToggleMotion }) {
  return (
    <div className={`floating-dock${visible ? " show" : ""}`} role="toolbar" aria-label="Quick actions">
      <button type="button" onClick={onOpenCmd} aria-label="Open command palette" title="Command Palette (Ctrl+K)">
        <FaSearch />
      </button>
      <button
        type="button"
        onClick={onToggleMotion}
        aria-label={motionPaused ? "Resume animations" : "Pause animations"}
        title={motionPaused ? "Resume animations" : "Pause animations"}
      >
        {motionPaused ? <FaPlay /> : <FaPause />}
      </button>
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        title="Toggle theme"
      >
        {theme === "dark" ? <FaSun /> : <FaMoon />}
      </button>
      <button
        type="button"
        className="dock-top"
        onClick={() => go("home")}
        aria-label="Scroll back to top"
        title="Back to top"
        style={{ "--prog": `${Math.round(progress * 100)}%` }}
      >
        <FaArrowUp />
      </button>
    </div>
  );
}

// ── Cursor Aura (silky GPU lerp follower) ───────────────────────────────────
function CursorAura({ paused }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || paused) return;
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 3;
    let cx = tx;
    let cy = ty;
    let rafId = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      cx += (tx - cx) * 0.085;
      cy += (ty - cy) * 0.085;
      el.style.transform = `translate3d(${cx - 210}px, ${cy - 210}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, [paused]);

  return <div ref={ref} className="cursor-aura" aria-hidden="true" />;
}

// ── Desktop Vertical Section Rail ───────────────────────────────────────────
function SectionRail({ active }) {
  return (
    <aside className="section-rail" aria-label="Page sections">
      {NAV.map(([id, label], idx) => (
        <button
          key={id}
          type="button"
          className={`rail-dot${active === id ? " on" : ""}`}
          onClick={() => go(id)}
          aria-label={`Jump to ${label}`}
          aria-current={active === id ? "location" : undefined}
        >
          <span className="rail-tip mono">
            0{idx + 1} {label}
          </span>
        </button>
      ))}
    </aside>
  );
}

// ── Mobile Bottom App Bar (thumb-friendly, visible ≤ 860px) ─────────────────
function MobileTabBar({ active, onOpenCmd }) {
  const items = [
    ["home", "Home", FaHome],
    ["prompt-lab", "Lab", FaProjectDiagram],
    ["skills", "Skills", FaCode],
    ["projects", "Work", FaBriefcase],
    ["contact", "Contact", FaEnvelope],
  ];
  return (
    <nav className="mobile-tab-bar" aria-label="Mobile quick navigation">
      {items.map(([id, label, Icon]) => (
        <button
          key={id}
          type="button"
          className={`mtb-btn${active === id ? " on" : ""}`}
          aria-current={active === id ? "location" : undefined}
          onClick={() => go(id)}
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
      <button
        type="button"
        className="mtb-btn"
        onClick={onOpenCmd}
        aria-label="Open quick search"
      >
        <FaSearch aria-hidden="true" />
        <span>Search</span>
      </button>
    </nav>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState("dark");
  const [motionPaused, setMotionPaused] = useState(false);
  useSmoothScroll({ paused: motionPaused });
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [inspectedProject, setInspectedProject] = useState(null);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const supportsScrollTimeline = useMemo(
    () =>
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)"),
    []
  );

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      showToast(`Copied ${EMAIL}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(EMAIL);
    }
  }, [showToast]);

  const copyPhone = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PHONE);
      setCopiedPhone(true);
      showToast(`Copied ${PHONE}`);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      showToast(PHONE);
    }
  }, [showToast]);

  const copySummary = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(RESUME_SUMMARY);
      showToast("Copied 30-second resume summary");
    } catch {
      showToast("Summary ready in About section");
    }
  }, [showToast]);

  // Apply theme attribute to root html
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#070811" : "#f3f1fb");
  }, [theme]);

  // Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll tracking (progress bar + scroll-up smart nav + hero parallax variable)
  useEffect(() => {
    let ticking = false;
    let prevY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrolled(y > 36);
      setProgress(Math.min(1, Math.max(0, y / max)));

      // Smoothly tuck navbar when scrolling down; pop open immediately when scrolling UP
      if (y < 140) {
        setNavHidden(false);
      } else if (y - prevY > 10) {
        setNavHidden(true);
      } else if (prevY - y > 6) {
        setNavHidden(false);
      }
      prevY = y;

      // Subtle GPU parallax offset consumed by Hero visual & aurora layers
      doc.style.setProperty("--scroll-y", `${Math.min(y, 900).toFixed(1)}px`);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active nav section tracking
  useEffect(() => {
    const map = {
      about: "home",
      services: "prompt-lab",
      process: "projects",
      education: "experience",
    };
    const ids = [
      "home",
      "prompt-lab",
      "about",
      "services",
      "skills",
      "projects",
      "process",
      "experience",
      "education",
      "contact",
    ];
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(map[e.target.id] || e.target.id);
        });
      },
      { rootMargin: "-38% 0px -54% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className={`App${motionPaused ? " motion-paused" : ""}`}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Scroll-driven top progress indicator */}
      <div
        className="scroll-progress"
        aria-hidden="true"
        style={supportsScrollTimeline ? undefined : { transform: `scaleX(${progress})` }}
      />

      {/* Ambient animated background layers */}
      <div className="noise-layer" aria-hidden="true" />
      <InteractiveCursor paused={motionPaused} />
      <div className="aurora-layer" aria-hidden="true">
        <span className="aurora a1" />
        <span className="aurora a2" />
        <span className="aurora a3" />
      </div>
      <NeuralCanvas theme={theme} paused={motionPaused} />

      <SectionRail active={active} />

      <Nav
        active={active}
        scrolled={scrolled}
        navHidden={navHidden}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((v) => !v)}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main>
        <Hero
          motionPaused={motionPaused}
          onCopyEmail={copyEmail}
          onCopyPhone={copyPhone}
          onOpenResume={() => setResumeOpen(true)}
        />
        <MarqueeBanner paused={motionPaused} onToggle={() => setMotionPaused((v) => !v)} />
        <Reveal variant="pop">
          <BentoShowcase onOpenResume={() => setResumeOpen(true)} />
        </Reveal>
        <AiLab onToast={showToast} />
        <About onCopySummary={copySummary} />
        <ImpactPillars />
        <Services />
        <SkillsShowcase
          Reveal={Reveal}
          onNavigate={go}
          onInspectProject={(p) => setInspectedProject(p)}
        />
        <Projects />
        <SdlcFlow Reveal={Reveal} />
        <Experience />
        <Education />
        <Contact
          onCopyEmail={copyEmail}
          onCopyPhone={copyPhone}
          copied={copied}
          copiedPhone={copiedPhone}
          onToast={showToast}
        />
      </main>

      <footer className="footer">
        <div className="footer-left">
          <p>&copy; {new Date().getFullYear()} Adhapureddy Mahesh · Java Developer</p>
          <span className="mono footer-hint">Press Ctrl+K for quick launcher · {PHONE}</span>
        </div>
        <div className="footer-right">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <button type="button" onClick={() => go("home")}>
            Back to top ↑
          </button>
        </div>
      </footer>

      <FloatingDock
        visible={scrolled}
        progress={progress}
        onOpenCmd={() => setCmdOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((v) => !v)}
      />

      <MobileTabBar active={active} onOpenCmd={() => setCmdOpen(true)} />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={go}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((v) => !v)}
        onCopyEmail={copyEmail}
        onCopyPhone={copyPhone}
        onCopySummary={copySummary}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onCopyEmail={copyEmail}
        onCopyPhone={copyPhone}
        onCopySummary={copySummary}
      />

      <PreviewModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast && (
          <>
            <FaCheck aria-hidden="true" /> {toast}
          </>
        )}
      </div>
    </div>
  );
}
