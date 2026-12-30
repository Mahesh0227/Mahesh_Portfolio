import {
  FaJava, FaAws, FaCss3Alt, FaRupeeSign, FaServer, FaRobot, FaCode, FaPlug,
  FaShieldAlt, FaDatabase, FaCogs, FaCheckCircle, FaLayerGroup,
} from "react-icons/fa";
import { MdPayments, MdOutlineAutoAwesome, MdSpeed } from "react-icons/md";
import {
  SiSpringboot, SiSpringsecurity, SiPython, SiFastapi, SiNodedotjs, SiExpress,
  SiApachemaven, SiJsonwebtokens, SiOpenai, SiSelenium, SiHtml5, SiJavascript,
  SiReact, SiTailwindcss, SiVite, SiMysql, SiDocker, SiGit, SiGithub, SiPostman,
  SiAppian, SiWhatsapp, SiGmail, SiNpm, SiSpring,
} from "react-icons/si";

export const FULL_NAME = "Adhapureddy Mahesh";
export const EMAIL = "maheshadhapureddy1216@gmail.com";
export const PHONE = "+91-7386515754";
export const PHONE_HREF = "tel:+917386515754";
export const WHATSAPP_HREF = "https://wa.me/917386515754";
export const GITHUB_URL = "https://github.com/Mahesh0227";
export const LINKEDIN_URL = "https://www.linkedin.com/in/adhapureddymahesh1216/";
export const PORTFOLIO_URL = "https://maheshadhapureddy-portfolio.vercel.app";
export const RESUME_URL = "/Mahesh_Adhapureddy_Resume.pdf";
export const LOCATION = "Hyderabad, India";

export const RESUME_SUMMARY =
  "Java Developer with 1.5 years of professional experience designing, developing, testing, debugging and supporting enterprise-grade production applications in Java (Spring Boot, Microservices, Spring Security), Python (FastAPI) and SQL. Builds microservice-based REST APIs and database-backed modules, follows secure coding practices, writes unit tests, and takes part in team code reviews. Hands-on experience with Docker and AWS.";

export const NAV = [
  ["home", "Home"],
  ["prompt-lab", "Live Lab"],
  ["skills", "Skills"],
  ["projects", "Work"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export const ROLES = [
  "Java Developer",
  "Spring Boot & Microservices Engineer",
  "Spring Security · JWT · RBAC",
  "Junior Software Engineer · Java & Python",
  "Full-Stack Java · React · Docker · AWS",
];

export const MARQUEE_ITEMS = [
  "Java (Core & Advanced)",
  "Spring Boot Microservices",
  "Spring Security · JWT · RBAC",
  "Python & FastAPI",
  "SQL & MySQL",
  "Docker & AWS",
  "REST APIs & JDBC",
  "Unit Testing & Code Reviews",
  "JSP / JSF Legacy Support",
  "Sensible AI · SenseML",
  "React · Vite · Tailwind CSS",
  "SabPaisa & Cashfree Payments",
  "WhatsApp & Email Automation",
  "Appian · SheetJS · Maven",
];

export const STATS = [
  { value: "1.5", label: "Years Production Exp.", detail: "Enterprise Java & Python" },
  { value: "7", label: "Projects Delivered", detail: "Backend, Microservices & UI" },
  { value: "5", label: "Live in Production", detail: "Real traffic & payments" },
  { value: "300+", label: "Document Types", detail: "90–95% SenseML accuracy" },
];

export const IMPACT_PILLARS = [
  {
    Icon: FaShieldAlt,
    color: "#22D3EE",
    title: "Enterprise Security First",
    metric: "JWT + RBAC",
    text: "Designs protected REST APIs with Spring Security, role-based access control, token troubleshooting, and secure coding standards.",
  },
  {
    Icon: FaCogs,
    color: "#A78BFA",
    title: "Microservices & Legacy Ready",
    metric: "Spring · JSP/JSF",
    text: "Builds new Spring Boot microservices and confidently maintains, debugs, and supports legacy JSP/JSF production Java modules.",
  },
  {
    Icon: MdSpeed,
    color: "#34D399",
    title: "Cloud & Shipping Velocity",
    metric: "Docker · AWS",
    text: "Takes features end to end: requirement gathering, schema & API design, unit tests, code reviews, Dockerization, and AWS deployment.",
  },
];

export const TECH = [
  {
    group: "Languages & Backend",
    badge: "Primary",
    items: [
      { name: "Java (Core & Adv.)", Icon: FaJava, color: "#F59E0B", level: 94, tag: "Lang" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F", level: 93, tag: "Core" },
      { name: "Spring Security", Icon: SiSpringsecurity, color: "#22C55E", level: 88, tag: "Auth" },
      { name: "Spring MVC", Icon: SiSpring, color: "#4ADE80", level: 88, tag: "Web" },
      { name: "Microservices", Icon: FaLayerGroup, color: "#A78BFA", level: 88, tag: "Arch" },
      { name: "Python", Icon: SiPython, color: "#3B82F6", level: 90, tag: "Lang" },
      { name: "FastAPI", Icon: SiFastapi, color: "#14B8A6", level: 88, tag: "API" },
      { name: "SQL / MySQL", Icon: SiMysql, color: "#38BDF8", level: 90, tag: "DB" },
      { name: "JDBC", Icon: FaDatabase, color: "#60A5FA", level: 88, tag: "Data" },
      { name: "JWT & RBAC", Icon: SiJsonwebtokens, color: "#D63AFF", level: 90, tag: "Auth" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E", level: 82, tag: "RT" },
      { name: "Express.js", Icon: SiExpress, color: "var(--icon-mono)", level: 82, tag: "API" },
    ],
  },
  {
    group: "Security, Quality & Cloud",
    badge: "Production",
    items: [
      { name: "Docker", Icon: SiDocker, color: "#2496ED", level: 86, tag: "Ops" },
      { name: "AWS", Icon: FaAws, color: "#FB923C", level: 82, tag: "Cloud" },
      { name: "Maven", Icon: SiApachemaven, color: "#F43F5E", level: 86, tag: "Build" },
      { name: "Git", Icon: SiGit, color: "#F05032", level: 92, tag: "VCS" },
      { name: "GitHub", Icon: SiGithub, color: "var(--icon-mono)", level: 92, tag: "VCS" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37", level: 93, tag: "API QA" },
      { name: "Unit Testing", Icon: FaCheckCircle, color: "#34D399", level: 86, tag: "QA" },
      { name: "Appian", Icon: SiAppian, color: "#60A5FA", level: 82, tag: "Plugin" },
    ],
  },
  {
    group: "Frontend",
    badge: "UI",
    items: [
      { name: "React", Icon: SiReact, color: "#22D3EE", level: 88, tag: "UI" },
      { name: "JavaScript", Icon: SiJavascript, color: "#FACC15", level: 88, tag: "Lang" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8", level: 90, tag: "CSS" },
      { name: "Vite", Icon: SiVite, color: "#818CF8", level: 86, tag: "Build" },
      { name: "HTML5", Icon: SiHtml5, color: "#F97316", level: 94, tag: "Web" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#38BDF8", level: 90, tag: "Web" },
    ],
  },
  {
    group: "AI, Automation & Integrations",
    badge: "Edge",
    items: [
      { name: "Sensible AI", Icon: MdOutlineAutoAwesome, color: "#F59E0B", level: 94, tag: "Doc AI" },
      { name: "LLMs & Prompts", Icon: FaRobot, color: "#A78BFA", level: 93, tag: "Prompt" },
      { name: "OpenAI API", Icon: SiOpenai, color: "#10A37F", level: 88, tag: "AI" },
      { name: "Selenium", Icon: SiSelenium, color: "#43B02A", level: 85, tag: "Auto" },
      { name: "Cashfree", Icon: MdPayments, color: "#10B981", level: 90, tag: "Pay" },
      { name: "SabPaisa", Icon: FaRupeeSign, color: "#FB923C", level: 88, tag: "Pay" },
      { name: "WhatsApp API", Icon: SiWhatsapp, color: "#25D366", level: 88, tag: "Alerts" },
      { name: "Email Automation", Icon: SiGmail, color: "#F87171", level: 88, tag: "Ops" },
      { name: "npm", Icon: SiNpm, color: "#EF4444", level: 86, tag: "Pkg" },
    ],
  },
];

export const CONCEPTS = [
  "OOP & Multithreading",
  "Microservices Architecture",
  "Spring Security & RBAC",
  "Secure Coding Practices",
  "REST API Design",
  "SDLC & Code Reviews",
  "Debugging & Legacy JSP/JSF",
  "Design for Scalability",
  "Maintainable Software Design",
  "Prompt Engineering & SenseML",
];

export const SERVICES = [
  {
    Icon: FaServer,
    color: "#22D3EE",
    metric: "Spring Boot",
    metricLabel: "microservices",
    title: "Enterprise Backend & APIs",
    text: "Secure, modular Java (Spring Boot, Spring MVC, JDBC) and Python (FastAPI) REST APIs with JWT/RBAC and MySQL.",
  },
  {
    Icon: FaRobot,
    color: "#A78BFA",
    metric: "90–95%",
    metricLabel: "accuracy",
    title: "AI Document Automation",
    text: "LLM prompts and SenseML queries extracting structured JSON from 300+ insurance document types in seconds.",
  },
  {
    Icon: FaCode,
    color: "#38BDF8",
    metric: "5 Live",
    metricLabel: "production apps",
    title: "Full-Stack Web Platforms",
    text: "Booking websites, admin dashboards, and fleet portals built with React, Vite, Tailwind CSS, Spring Boot, and MySQL.",
  },
  {
    Icon: FaPlug,
    color: "#34D399",
    metric: "End-to-end",
    metricLabel: "Docker · AWS",
    title: "Payments, Cloud & Legacy Support",
    text: "SabPaisa/Cashfree gateways, WhatsApp/email automation, JSP/JSF debugging, Docker containers, and AWS deployments.",
  },
];

export const PROJECTS = [
  {
    title: "BSH Accounts",
    kind: "Expense & Income Management System",
    date: "Nov 2025",
    category: "Backend & Full-Stack",
    featured: true,
    impact: "Java · Spring Boot · JDBC · JWT · RBAC",
    accent: "#34D399",
    grad: ["#064e3b", "#0f172a"],
    Icons: [FaJava, SiSpringboot, SiMysql],
    description:
      "Full-stack income and expense management application built with Spring Boot and JDBC-based MySQL access, featuring role-based access control, JWT authentication, file uploads, and monthly/yearly financial reports.",
    highlights: [
      "Java + Spring Boot REST backend with JDBC-based MySQL persistence",
      "JWT authentication and role-based access control (RBAC)",
      "Secure receipt file uploads and monthly/yearly reporting",
    ],
    tags: ["Java", "Spring Boot", "JDBC", "MySQL", "JWT", "RBAC"],
    slug: "bsh-accounts",
    preview: "https://exp.bshtaxiservices.com/",
    links: [
      { label: "Live", url: "https://exp.bshtaxiservices.com/" },
      { label: "GitHub", url: "https://github.com/Mahesh0227/BSH_Accounts" },
    ],
  },
  {
    title: "HTML to Excel Converter",
    kind: "Microservice Appian Plugin",
    date: "Nov 2025 – Jan 2026",
    category: "Enterprise",
    featured: true,
    impact: "Java Microservice · Merged & Nested Cells",
    accent: "#F59E0B",
    grad: ["#451a03", "#1e1b4b"],
    Icons: [FaJava, SiSpringboot, SiAppian],
    description:
      "Java/Spring Boot microservice-based plugin (Maven, SheetJS) that accurately converts HTML tables containing merged and nested cells into clean .xlsx and .csv exports for enterprise Appian reporting.",
    highlights: [
      "Microservice architecture built with Java, Spring Boot & Maven",
      "SheetJS engine preserving complex rowspan/colspan & nested tables",
      "Outputs production-ready .xlsx and .csv files for Appian workflows",
    ],
    tags: ["Java", "Spring Boot", "Maven", "SheetJS", "Appian"],
    links: [],
  },
  {
    title: "NRK Travels",
    kind: "Booking Website",
    date: "2026",
    category: "Live Web",
    featured: false,
    impact: "Live Production · SabPaisa + SEO",
    accent: "#8B5CF6",
    grad: ["#1e1b4b", "#312e81"],
    Icons: [SiReact, SiVite, SiTailwindcss],
    description:
      "End-to-end travel booking website for NRK Travels with SabPaisa payment gateway integration, technical SEO enhancements, and mobile performance optimization.",
    highlights: [
      "Gathered stakeholder requirements & shipped end to end",
      "SabPaisa payment gateway integration with status verification",
      "Improved SEO visibility and mobile load performance",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "SabPaisa", "SEO"],
    slug: "nrk-travels",
    preview: "https://www.nrktravels.in/",
    links: [{ label: "Visit Site", url: "https://www.nrktravels.in/" }],
  },
  {
    title: "BSH Taxi Services",
    kind: "Booking & Automation",
    date: "2026",
    category: "Live Web",
    featured: false,
    impact: "Cashfree + Automated WhatsApp/Email",
    accent: "#22D3EE",
    grad: ["#082f49", "#1e1b4b"],
    Icons: [SiReact, SiWhatsapp, SiGmail],
    description:
      "Production taxi booking platform featuring Cashfree payment gateway integration and automated WhatsApp & email notifications for trip assignment, start, and cancellation events.",
    highlights: [
      "Cashfree checkout with production debugging & reliability checks",
      "Automated WhatsApp and email lifecycle alerts per trip event",
      "Owned full frontend, backend, database, and deployment",
    ],
    tags: ["React", "Cashfree", "WhatsApp API", "Email Automation"],
    slug: "bsh-taxi",
    preview: "https://www.bshtaxiservices.com/",
    links: [{ label: "Visit Site", url: "https://www.bshtaxiservices.com/" }],
  },
  {
    title: "NRK Fleet Management",
    kind: "Multi-Company Fleet ERP",
    date: "2026",
    category: "Backend & Full-Stack",
    featured: false,
    impact: "RBAC · Vehicles · Trips · Accounts",
    accent: "#38BDF8",
    grad: ["#0c4a6e", "#172554"],
    Icons: [SiReact, SiSpringboot, SiMysql],
    description:
      "Dedicated fleet and trip management platform for NRK Travels to manage vehicles, drivers, live trip assignments, and day-to-day accounts from one unified dashboard.",
    highlights: [
      "Unified tracking for vehicles, drivers, trips, and accounts",
      "Role-based access flows and operational status summaries",
      "Built for fast daily reconciliation by non-technical staff",
    ],
    tags: ["React", "Spring Boot", "MySQL", "Dashboard"],
    slug: "nrk-fleet",
    mock: "fleet",
    preview: "https://nrktravelsaccounts.com/",
    links: [{ label: "Live", url: "https://nrktravelsaccounts.com/" }],
  },
  {
    title: "Medha XL Admin Portal",
    kind: "Admin Dashboard",
    date: "Jun 2025",
    category: "Live Web",
    featured: false,
    impact: "Spring Boot · Fee & Batch Tracking",
    accent: "#A78BFA",
    grad: ["#1e293b", "#312e81"],
    Icons: [SiSpringboot, SiTailwindcss, SiJavascript],
    description:
      "Admin dashboard for student registration, fee tracking, batch scheduling, and payment reports with instant search and multi-criteria filtering.",
    highlights: [
      "Spring Boot backend serving student & payment endpoints",
      "Real-time search, filtering, and batch scheduling controls",
      "Clean Tailwind CSS + JavaScript responsive dashboard",
    ],
    tags: ["Spring Boot", "JavaScript", "HTML", "Tailwind CSS"],
    slug: "medha-xl",
    preview: "https://www.medhatest.com/",
    links: [
      { label: "Live", url: "https://www.medhatest.com/" },
      { label: "GitHub", url: "https://github.com/Mahesh0227/live-project" },
    ],
  },
  {
    title: "LinkedIn AI Agent",
    kind: "AI Workflow Automation",
    date: "2025",
    category: "AI & Automation",
    featured: true,
    impact: "LLM Outreach · Rate Limited",
    accent: "#EC4899",
    grad: ["#3b0764", "#172554"],
    Icons: [SiPython, SiSelenium, SiOpenai],
    description:
      "AI automation agent that browses LinkedIn profiles and sends personalized LLM-generated connection requests and messages with persistent session management and rate limiting.",
    highlights: [
      "OpenAI LLM prompt engineering for context-aware outreach copy",
      "Persistent Selenium session handling across runs",
      "Smart rate limiting and safeguard pacing",
    ],
    tags: ["Python", "Selenium", "OpenAI API", "LLMs"],
    links: [],
  },
];

export const PROJECT_FILTERS = [
  "All",
  "Backend & Full-Stack",
  "Live Web",
  "Enterprise",
  "AI & Automation",
];

export const STEPS = [
  { num: "01", title: "Requirements", text: "Align with product managers, stakeholders, and edge cases before designing schemas." },
  { num: "02", title: "Architect", text: "Design Spring Boot/FastAPI microservices, SQL tables, JWT/RBAC security & AI prompts." },
  { num: "03", title: "Build Clean", text: "Write maintainable, modular Java, Python & React following secure coding practices." },
  { num: "04", title: "Test & Review", text: "Add unit tests, participate in code reviews, debug tokens/payments, and benchmark accuracy." },
  { num: "05", title: "Deploy & Support", text: "Containerize with Docker, ship on AWS, monitor production, and maintain legacy JSP/JSF." },
];

export const EXPERIENCES = [
  {
    role: "Junior Software Engineer",
    company: "Tech Tammina LLC — Hyderabad, India",
    duration: "Aug 2025 – Present",
    current: true,
    groups: [
      {
        heading: "Java Microservices, Security & Production Engineering",
        points: [
          "Design, develop, and maintain Java and Spring Boot microservices and REST APIs for enterprise applications, covering business logic, database access, and service integration.",
          "Implement authentication and authorization with Spring Security, JWT, and role-based access control (RBAC), following secure coding practices to protect sensitive data and reduce vulnerabilities.",
          "Write unit tests to keep code well designed, readable, and reliable; participate in team code reviews to improve quality, maintainability, and knowledge sharing.",
          "Debug and support legacy and production Java applications, including JSP/JSF-based modules; troubleshoot authentication, token, and payment-flow issues in production.",
        ],
      },
      {
        heading: "AMS, Fleet Management & HTML-to-Excel Microservice Plugin",
        points: [
          "Develop Spring Boot backend modules for an Agency Management System (AMS) and a multi-company Fleet Management System with RBAC and payment integrations; containerized with Docker and deployed on AWS.",
          "Built a Java/Spring Boot microservice-based HTML to Excel Converter plugin (Maven, SheetJS) converting HTML tables with merged and nested cells to .xlsx/.csv for Appian reporting.",
          "Work closely with product managers, designers, and engineers to understand requirements, plan solutions, and deliver work aligned with business goals.",
        ],
      },
      {
        heading: "AI Document Automation (Sensible AI)",
        points: [
          "Automated insurance document extraction (policy renewals, ACORD forms) using Sensible AI, LLM prompts, and SenseML queries across 300+ document types at 90–95% accuracy — cutting processing time from hours to seconds.",
        ],
      },
    ],
    skills: [
      "Java", "Spring Boot", "Microservices", "Spring Security", "JWT", "RBAC",
      "JSP/JSF", "FastAPI", "Docker", "AWS", "Maven", "SheetJS", "Appian", "Sensible AI",
    ],
  },
  {
    role: "Freelance Full-Stack Developer (Part-time)",
    company: "NRK Travels & BSH Taxi Services — Remote",
    duration: "2026 – Present",
    current: true,
    groups: [
      {
        heading: "Client Ownership: Requirements → Production",
        points: [
          "Gathered requirements directly from business stakeholders, then owned design, development, database, testing, deployment, and live debugging.",
          "Built React booking websites for both clients, integrating SabPaisa and Cashfree payment gateways; automated WhatsApp and email notifications for trip assignment, start, and cancellation.",
          "Improved SEO and mobile performance for NRK Travels (nrktravels.in).",
        ],
      },
    ],
    skills: ["React", "Vite", "Tailwind CSS", "SabPaisa", "Cashfree", "WhatsApp API", "SEO", "MySQL"],
  },
];

export const EDUCATION = [
  {
    title: "B.Tech in Mechanical Engineering",
    school: "Sir C.R. Reddy College of Engineering, Eluru (JNTUK)",
    meta: "2022 – 2025 · CGPA: 8.02",
  },
  {
    title: "Diploma in Mechanical Engineering",
    school: "Government Polytechnic College, Vijayawada (SBTET)",
    meta: "2018 – 2021 · 67.04%",
  },
];

export const CERTS = [
  { name: "Java Full Stack", issuer: "SDI NSDC", year: "2025" },
  { name: "Java Programming", issuer: "Internz Learn", year: "2025" },
  { name: "Python Programming", issuer: "Udemy", year: "2024" },
  { name: "Machine Learning using Python", issuer: "Inspire Softech Solutions", year: "2024" },
];

export const ARCH_NODES = [
  {
    id: "client",
    label: "Clients & Channels",
    tech: "React · Vite · Appian",
    color: "#22D3EE",
    role: "Web booking portals, admin dashboards, and Appian enterprise reporting interfaces.",
    bullets: [
      "NRK Travels & BSH Taxi responsive booking storefronts",
      "Medha XL & Fleet Management operational dashboards",
      "Appian UI triggering HTML→Excel plugin reports",
    ],
  },
  {
    id: "security",
    label: "Security & Auth Layer",
    tech: "Spring Security · JWT · RBAC",
    color: "#A78BFA",
    role: "Protects sensitive multi-company and financial endpoints with stateless token verification.",
    bullets: [
      "Role-Based Access Control across multi-tenant AMS/Fleet modules",
      "JWT lifecycle validation & token debugging in production",
      "Secure coding practices preventing unauthorized access",
    ],
  },
  {
    id: "services",
    label: "Core Microservices",
    tech: "Spring Boot · FastAPI",
    color: "#34D399",
    role: "Business logic services written in Java/Spring Boot & Python/FastAPI with unit tests.",
    bullets: [
      "HTML-to-Excel converter microservice (Maven + SheetJS)",
      "BSH Accounts expense/income APIs (Spring Boot + JDBC)",
      "Legacy JSP/JSF maintenance & production bug resolution",
    ],
  },
  {
    id: "data",
    label: "Data & Cloud Infra",
    tech: "MySQL · Docker · AWS",
    color: "#F59E0B",
    role: "Reliable SQL persistence packaged into reproducible containers and deployed on AWS.",
    bullets: [
      "Normalized MySQL schemas & JDBC query pipelines",
      "Dockerized backend services for consistent deployment",
      "AWS cloud hosting with Postman-tested REST contracts",
    ],
  },
  {
    id: "ai-ext",
    label: "AI & Integrations",
    tech: "Sensible AI · Payments · Alerts",
    color: "#EC4899",
    role: "Automates high-volume document extraction, live payments, and event-driven messaging.",
    bullets: [
      "Sensible AI + SenseML across 300+ doc types (90–95% accuracy)",
      "Cashfree & SabPaisa payment gateway integrations",
      "Automated WhatsApp & email notifications on trip events",
    ],
  },
];

export const AI_PRESETS = [
  {
    label: "Java Developer Profile",
    prompt: "Give me a quick summary of Adhapureddy Mahesh as a Java Developer.",
    latency: "98ms",
    tokens: "78 tokens",
    response:
      "Adhapureddy Mahesh is a Java Developer (1.5 years production experience) specializing in Core & Advanced Java, Spring Boot, Microservices, Spring Security (JWT, RBAC), SQL/MySQL, Docker, and AWS.\n\n• Enterprise Java: Designs REST APIs, microservice modules, unit tests & participates in code reviews at Tech Tammina LLC.\n• Legacy & Prod Support: Debugs JSP/JSF modules, authentication/token issues & payment flows.\n• Plus Edge: Hands-on with Python (FastAPI), React booking apps, and Sensible AI/SenseML automation (90–95% accuracy).",
    jumpTo: "experience",
    jumpLabel: "View Full Experience",
  },
  {
    label: "Java & Backend Skills",
    prompt: "List Mahesh's Java, Spring Boot, security and cloud expertise.",
    latency: "106ms",
    tokens: "72 tokens",
    response:
      "• Languages: Java (Core & Advanced), Python, SQL, JavaScript\n• Frameworks: Spring Boot, Spring MVC, Spring Framework, Spring Security, Microservices, FastAPI, Node.js, Express.js, JDBC, Maven\n• Security & Quality: JWT, RBAC, Secure Coding, Unit Testing, Code Reviews, JSP/JSF Debugging\n• Cloud & Data: MySQL, Docker, AWS, Git, GitHub, Postman, Appian\n• Concepts: OOP, Multithreading, SDLC, Scalability & Maintainability",
    jumpTo: "skills",
    jumpLabel: "Explore Tech Stack",
  },
  {
    label: "Production Projects",
    prompt: "Which projects highlight Mahesh's Spring Boot & full-stack work?",
    latency: "114ms",
    tokens: "82 tokens",
    response:
      "1. BSH Accounts (Nov 2025) — Java, Spring Boot, JDBC, MySQL, JWT, RBAC, file uploads & financial reports\n2. HTML to Excel Converter Plugin — Java/Spring Boot microservice (Maven, SheetJS) for Appian reporting\n3. NRK Fleet Management — Multi-company vehicles, trips & accounts ERP\n4. Medha XL Admin Portal (Jun 2025) — Spring Boot dashboard for students, fees & batches\n5. NRK Travels & BSH Taxi — Live React booking apps with SabPaisa, Cashfree & WhatsApp/email alerts",
    jumpTo: "projects",
    jumpLabel: "Inspect Selected Work",
  },
  {
    label: "Contact & Hiring Info",
    prompt: "How can a recruiter reach Mahesh directly?",
    latency: "84ms",
    tokens: "51 tokens",
    response:
      "Direct recruiter contact details:\n\n• Phone / WhatsApp: +91-7386515754\n• Email: maheshadhapureddy1216@gmail.com\n• Location: Hyderabad, India (Remote OK)\n• LinkedIn: linkedin.com/in/adhapureddymahesh1216\n• GitHub: github.com/Mahesh0227\n• Education: B.Tech (CGPA 8.02, 2022–2025)",
    jumpTo: "contact",
    jumpLabel: "Jump to Contact",
  },
];

export const EXTRACTION_DEMO = {
  sourceLabel: "ACORD Insurance Renewal · Raw OCR Input",
  rawText: `POLICY RENEWAL NOTICE
Carrier: Horizon Mutual Assurance
Policy No: HM-2026-88412-IND
Named Insured: NRK Fleet Pvt. Ltd.
Effective: 01 Apr 2026 to 31 Mar 2027
Total Annual Premium: INR 1,84,500.00
Coverage: Commercial Fleet (24 Vehicles)
Deductible: INR 15,000 per claim
Status: Approved — Pending Payment`,
  promptTemplate: `Extract policy metadata using SenseML + strict JSON schema.
Rules: normalize dates to ISO-8601, currency to numeric,
confidence score per field, return null if missing.`,
  jsonOutput: `{
  "document_type": "ACORD_POLICY_RENEWAL",
  "confidence": 0.94,
  "carrier": "Horizon Mutual Assurance",
  "policy_number": "HM-2026-88412-IND",
  "insured_entity": "NRK Fleet Pvt. Ltd.",
  "term": {
    "effective_from": "2026-04-01",
    "expires_on": "2027-03-31"
  },
  "financials": {
    "annual_premium_inr": 184500,
    "deductible_inr": 15000
  },
  "fleet_units": 24,
  "status": "APPROVED_PENDING_PAYMENT",
  "processing_time_ms": 820
}`,
};
