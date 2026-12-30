import React, { useEffect, useRef, useState } from "react";
import {
  FaArrowRight, FaBolt, FaCheck, FaCheckCircle, FaCopy, FaPlay, FaProjectDiagram,
  FaRedo, FaTerminal,
} from "react-icons/fa";
import { MdOutlineAutoAwesome } from "react-icons/md";
import {
  AI_PRESETS, ARCH_NODES, CERTS, EDUCATION, EMAIL, EXTRACTION_DEMO, PHONE,
} from "../data/portfolioData";

function buildSmartResponse(query) {
  const q = query.trim().toLowerCase();
  const base = (response, jumpTo, jumpLabel, latency = "92ms") => ({
    label: "Custom Query",
    prompt: query.trim(),
    latency,
    tokens: `${Math.max(24, response.split(/\s+/).length)} words`,
    response,
    jumpTo,
    jumpLabel,
  });

  if (/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))\b/.test(q)) {
    return base(
      "Hey! 👋 I'm Mahesh's portfolio assistant.\n\nAdhapureddy Mahesh is a Java Developer with 1.5 years of production experience in Spring Boot, Microservices, Spring Security (JWT/RBAC), SQL/MySQL, Docker, AWS, Python (FastAPI), and Sensible AI (300+ doc types).\n\nAsk me about his experience, Java skills, projects, education, certifications, or phone/email!",
      "about",
      "Go to Summary",
      "64ms"
    );
  }

  if (/(education|degree|b\.?tech|btech|college|jntuk|cgpa|diploma|polytechnic|sbtet|study|graduat)/.test(q)) {
    return base(
      `Education background:\n\n• ${EDUCATION[0].title}\n  ${EDUCATION[0].school} (${EDUCATION[0].meta})\n\n• ${EDUCATION[1].title}\n  ${EDUCATION[1].school} (${EDUCATION[1].meta})`,
      "education",
      "View Education",
      "78ms"
    );
  }

  if (/(cert|certificate|udemy|nsdc|internz|inspire|course|machine learning|ml\b)/.test(q)) {
    return base(
      `Certifications completed:\n\n${CERTS.map((c) => `• ${c.name} — ${c.issuer} (${c.year})`).join("\n")}`,
      "education",
      "View Certifications",
      "74ms"
    );
  }

  if (/(ai|sensible|senseml|prompt|llm|openai|extract|acord|300|doc|automation|selenium|linkedin)/.test(q)) {
    return base(
      "AI & Document Automation highlights:\n\n• Sensible AI & SenseML: Automated insurance document extraction (ACORD forms, policy renewals) across 300+ document types at 90–95% accuracy — cutting processing time from hours to seconds.\n• LinkedIn AI Agent: Python + Selenium + OpenAI API outreach agent with persistent sessions and rate limiting.\n\nTip: Switch to the 'Doc → JSON Extractor' tab above to run a live demo!",
      "experience",
      "See AI Impact",
      "112ms"
    );
  }

  if (/(bsh\s*account|expense|income|jdbc)/.test(q)) {
    return base(
      "BSH Accounts (Nov 2025) — Expense & Income Management System:\n\n• Backend: Java, Spring Boot, JDBC, MySQL\n• Security: JWT authentication + Role-Based Access Control (RBAC)\n• Features: Receipt file uploads, monthly & yearly financial reports\n• Live: https://exp.bshtaxiservices.com/\n• GitHub: github.com/Mahesh0227/BSH_Accounts",
      "projects",
      "Open Projects",
      "88ms"
    );
  }

  if (/(excel|xlsx|csv|sheetjs|appian|plugin|html\s*to\s*excel)/.test(q)) {
    return base(
      "HTML to Excel Converter Plugin (Nov 2025 – Jan 2026):\n\n• Built as a Java / Spring Boot microservice (Maven, SheetJS)\n• Converts complex HTML tables with merged (rowspan/colspan) and nested cells into clean .xlsx and .csv files\n• Deployed for enterprise Appian reporting at Tech Tammina LLC",
      "projects",
      "View Project",
      "86ms"
    );
  }

  if (/(nrk|bsh\s*taxi|taxi|sabpaisa|cashfree|whatsapp|medha|fleet|travel)/.test(q)) {
    return base(
      "Live production web & fleet projects:\n\n1. NRK Travels (nrktravels.in) — React, Vite, Tailwind, SabPaisa payments, SEO & mobile optimization\n2. BSH Taxi Services (bshtaxiservices.com) — React, Cashfree payments + automated WhatsApp & email trip alerts\n3. NRK Fleet Management (nrktravelsaccounts.com) — Vehicles, drivers, trips & accounts ERP\n4. Medha XL Admin Portal (Jun 2025, medhatest.com) — Spring Boot dashboard for students, fees & batches",
      "projects",
      "Explore All Projects",
      "94ms"
    );
  }

  if (/(exp|experience|year|tammina|company|work|role|jsp|jsf|legacy|ams|freelance|current)/.test(q)) {
    return base(
      "Experience (1.5 years total production experience):\n\n• Junior Software Engineer — Tech Tammina LLC, Hyderabad (Aug 2025 – Present)\n  Java & Spring Boot microservices, REST APIs, Spring Security (JWT/RBAC), unit tests, code reviews, legacy JSP/JSF support, AMS & Fleet modules (Docker, AWS), HTML→Excel Appian plugin, and Sensible AI (300+ doc types, 90–95% accuracy).\n\n• Freelance Full-Stack Developer — NRK Travels & BSH Taxi (2026 – Present)\n  Requirements → design, dev, MySQL, SabPaisa/Cashfree payments, WhatsApp/email automation, SEO & deployment.",
      "experience",
      "View Timeline",
      "104ms"
    );
  }

  if (/(java|spring|micro|security|jwt|rbac|sql|mysql|python|fastapi|docker|aws|maven|git|postman|skill|stack|backend|react|node)/.test(q)) {
    return {
      ...AI_PRESETS[1],
      prompt: query.trim(),
    };
  }

  if (/(hire|contact|phone|call|number|email|resume|cv|job|reach|hyderabad|remote|mail|linkedin|github)/.test(q)) {
    return base(
      `Direct contact details for Adhapureddy Mahesh:\n\n• Phone / WhatsApp: ${PHONE}\n• Email: ${EMAIL}\n• Location: Hyderabad, India (Remote OK)\n• LinkedIn: linkedin.com/in/adhapureddymahesh1216\n• GitHub: github.com/Mahesh0227`,
      "contact",
      "Go to Contact",
      "72ms"
    );
  }

  if (/(project|portfolio|built|app|website)/.test(q)) {
    return {
      ...AI_PRESETS[2],
      prompt: query.trim(),
    };
  }

  return base(
    `I received your query: "${query.trim()}".\n\nI'm a local portfolio assistant tuned to Adhapureddy Mahesh's profile (Java Developer · 1.5 years experience · Spring Boot · Microservices · JWT/RBAC · Docker · AWS · Python FastAPI · Sensible AI 300+ doc types).\n\nTry asking:\n• "experience" or "Tech Tammina"\n• "Java skills" or "Spring Security"\n• "BSH Accounts" or "HTML to Excel"\n• "education" or "certifications"\n• "phone" or "contact"`,
    "projects",
    "Explore Selected Work",
    "84ms"
  );
}

export default function PromptPlayground({ onNavigate, onToast }) {
  const [tab, setTab] = useState("arch"); // Default: Java Microservices Flow
  const [activePreset, setActivePreset] = useState(AI_PRESETS[0]);
  const [input, setInput] = useState("");
  const [inputHint, setInputHint] = useState("");
  const [streamed, setStreamed] = useState(AI_PRESETS[0].response);
  const [streaming, setStreaming] = useState(false);

  // Interactive Architecture tab
  const [selectedNode, setSelectedNode] = useState(ARCH_NODES[2]);

  // Doc -> JSON Extraction tab state
  const [extractState, setExtractState] = useState("done");
  const [extractStep, setExtractStep] = useState(3);
  const [copiedJson, setCopiedJson] = useState(false);

  const inputRef = useRef(null);
  const streamTimer = useRef(null);
  const extractTimers = useRef([]);

  useEffect(() => {
    return () => {
      clearInterval(streamTimer.current);
      extractTimers.current.forEach(clearTimeout);
    };
  }, []);

  const runPrompt = (preset) => {
    clearInterval(streamTimer.current);
    setInputHint("");
    setActivePreset(preset);
    setStreamed("");
    setStreaming(true);

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setStreamed(preset.response);
      setStreaming(false);
      return;
    }

    let idx = 0;
    const text = preset.response;
    streamTimer.current = setInterval(() => {
      idx += 6;
      if (idx >= text.length) {
        setStreamed(text);
        setStreaming(false);
        clearInterval(streamTimer.current);
      } else {
        setStreamed(text.slice(0, idx));
      }
    }, 12);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) {
      setInputHint("Please type a question first (e.g. 'experience', 'BSH Accounts', 'education') or click a chip above.");
      inputRef.current?.focus();
      return;
    }
    setInput("");
    runPrompt(buildSmartResponse(q));
  };

  const runExtraction = () => {
    extractTimers.current.forEach(clearTimeout);
    extractTimers.current = [];
    setExtractState("running");
    setExtractStep(0);

    extractTimers.current.push(setTimeout(() => setExtractStep(1), 320));
    extractTimers.current.push(setTimeout(() => setExtractStep(2), 700));
    extractTimers.current.push(
      setTimeout(() => {
        setExtractStep(3);
        setExtractState("done");
      }, 1150)
    );
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(EXTRACTION_DEMO.jsonOutput);
      setCopiedJson(true);
      onToast?.("Structured JSON copied to clipboard");
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      onToast?.("Unable to copy — select the JSON manually");
    }
  };

  const steps = ["OCR Tokenize", "SenseML Match", "Schema Validate", "JSON Ready"];

  return (
    <div className="lab-shell">
      <div className="lab-topbar">
        <div className="lab-brand">
          <span className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mono lab-title">
            <FaTerminal aria-hidden="true" /> mahesh-eng-runtime.v3
          </span>
        </div>

        <div className="lab-tabs" role="tablist" aria-label="Interactive lab modes">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "arch"}
            className={`lab-tab${tab === "arch" ? " on" : ""}`}
            onClick={() => setTab("arch")}
          >
            <FaProjectDiagram aria-hidden="true" /> Microservices Flow
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "assistant"}
            className={`lab-tab${tab === "assistant" ? " on" : ""}`}
            onClick={() => setTab("assistant")}
          >
            <MdOutlineAutoAwesome aria-hidden="true" /> Ask Mahesh AI
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "extractor"}
            className={`lab-tab${tab === "extractor" ? " on" : ""}`}
            onClick={() => setTab("extractor")}
          >
            <FaBolt aria-hidden="true" /> Doc → JSON Extractor
          </button>
        </div>

        <div className="lab-meta mono">
          <span className="status-dot" aria-hidden="true" /> Interactive Demo
        </div>
      </div>

      {tab === "assistant" && (
        <div className="lab-body">
          <div className="prompt-chips" role="group" aria-label="Suggested prompts">
            {AI_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className={`prompt-chip${activePreset.label === preset.label ? " active" : ""}`}
                onClick={() => runPrompt(preset)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="terminal-view">
            <div className="term-user">
              <span className="mono tag-user">QUERY</span>
              <p>{activePreset.prompt}</p>
            </div>

            <div className="term-assistant" aria-live="polite">
              <div className="term-assistant-head">
                <span className="mono tag-ai">
                  <MdOutlineAutoAwesome aria-hidden="true" /> MAHESH_RESUME_AGENT
                </span>
                <span className="mono term-stats">
                  {activePreset.latency} · {activePreset.tokens}
                </span>
              </div>
              <pre className="term-output">
                {streamed}
                {streaming && <span className="stream-cursor" aria-hidden="true" />}
              </pre>
              {!streaming && activePreset.jumpTo && (
                <button
                  type="button"
                  className="jump-pill"
                  onClick={() => onNavigate(activePreset.jumpTo)}
                >
                  {activePreset.jumpLabel} <FaArrowRight />
                </button>
              )}
            </div>
          </div>

          <form className="prompt-input-row" onSubmit={handleSubmit}>
            <label htmlFor="ai-prompt-input" className="visually-hidden">
              Ask about Mahesh's Java, Spring Boot, AI, or contact info
            </label>
            <input
              ref={inputRef}
              id="ai-prompt-input"
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (inputHint) setInputHint("");
              }}
              placeholder="Ask anything — e.g. 'experience', 'education', 'BSH Accounts', 'phone'..."
            />
            <button type="submit" className="btn primary sm">
              Run Query <FaArrowRight />
            </button>
          </form>
          {inputHint && (
            <p className="mono" style={{ fontSize: "0.74rem", color: "#fbbf24" }} role="alert">
              {inputHint}
            </p>
          )}
        </div>
      )}

      {tab === "arch" && (
        <div className="lab-body">
          <p className="arch-hint mono">
            Click any node to inspect how I architect secure, containerized production systems:
          </p>

          <div className="arch-flow" role="group" aria-label="Production architecture nodes">
            {ARCH_NODES.map((node, idx) => (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  className={`arch-node${selectedNode.id === node.id ? " active" : ""}`}
                  style={{ "--nc": node.color }}
                  onClick={() => setSelectedNode(node)}
                >
                  <span className="arch-step mono">0{idx + 1}</span>
                  <strong>{node.label}</strong>
                  <small className="mono">{node.tech}</small>
                </button>
                {idx < ARCH_NODES.length - 1 && (
                  <span className="arch-connector" aria-hidden="true">
                    <i />
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="arch-detail" style={{ "--nc": selectedNode.color }}>
            <div className="arch-detail-head">
              <div>
                <span className="mono arch-detail-tag">{selectedNode.tech}</span>
                <h3>{selectedNode.label}</h3>
              </div>
              <span className="mono arch-live-pill">Production Pattern</span>
            </div>
            <p>{selectedNode.role}</p>
            <ul>
              {selectedNode.bullets.map((b) => (
                <li key={b}>
                  <FaCheckCircle aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === "extractor" && (
        <div className="lab-body">
          <div className="pipeline-bar" aria-label="Extraction pipeline stages">
            {steps.map((s, idx) => (
              <div
                key={s}
                className={`pipe-step${idx < extractStep || extractState === "done" ? " done" : ""}${
                  extractState === "running" && idx === extractStep ? " active" : ""
                }`}
              >
                <span className="pipe-num mono">0{idx + 1}</span>
                <span>{s}</span>
              </div>
            ))}
          </div>

          <div className="extract-grid">
            <div className="extract-pane">
              <div className="pane-head">
                <span className="mono">{EXTRACTION_DEMO.sourceLabel}</span>
                <span className="pane-badge">Unstructured</span>
              </div>
              <pre className="extract-pre mono">{EXTRACTION_DEMO.rawText}</pre>
              <div className="prompt-box">
                <small className="mono">SenseML / LLM System Prompt</small>
                <p className="mono">{EXTRACTION_DEMO.promptTemplate}</p>
              </div>
            </div>

            <div className="extract-pane output">
              <div className="pane-head">
                <span className="mono">Structured Output · JSON</span>
                <div className="pane-actions">
                  <button
                    type="button"
                    className="mini-btn"
                    onClick={runExtraction}
                    disabled={extractState === "running"}
                  >
                    {extractState === "running" ? (
                      <>
                        <FaPlay /> Running…
                      </>
                    ) : (
                      <>
                        <FaRedo /> Re-run
                      </>
                    )}
                  </button>
                  <button type="button" className="mini-btn" onClick={copyJson}>
                    {copiedJson ? <FaCheck /> : <FaCopy />} {copiedJson ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
              <pre className={`extract-pre mono json-out${extractState === "running" ? " pulsing" : ""}`}>
                {extractState === "running"
                  ? "// Executing SenseML schema query...\n// Normalizing ISO-8601 dates & INR currency...\n// Scoring extraction confidence (90–95% target)..."
                  : EXTRACTION_DEMO.jsonOutput}
              </pre>
              <div className="extract-footer mono">
                <span>Accuracy: <strong>94%</strong></span>
                <span>Latency: <strong>0.82s</strong></span>
                <span>300+ Doc Types Supported</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
