"use client";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type ReactNode
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Map as MapIcon,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Trophy,
  X
} from "lucide-react";
import CarsDemo from "./cars-demo";
import Achievements from "./achievements";
import GuardDemo from "./guard-demo";
import { STATIONS, type Insets, type StationId } from "./stations";

// The 3D code is large, so it loads after the page and only in the browser.
const MapScene = dynamic(() => import("./map-scene"), { ssr: false });

const email = "vamsisinguru40@gmail.com";
const phone = "+917702208537";
const phoneText = "+91 77022 08537";
const whatsapp = `https://wa.me/${phone.slice(1)}`;
const linkedin = "https://linkedin.com/in/vamsisinguru";
const github = "https://github.com/vamsisinguru";
const resume = "/Vamsi-Krishna-Resume.pdf";

const projects = [
  {
    number: "01",
    name: "Jay Cars",
    type: "Car rental platform",
    summary: "A car rental website where customers explore vehicles, rental prices and booking details.",
    flow: ["Browse vehicles", "Compare prices", "Enquire & book"],
    built: [
      "Developed a responsive car rental platform for customers to explore available vehicles.",
      "Added vehicle listings with rental prices and booking-related information.",
      "Displayed multiple vehicle categories: Dzire, Ertiga, Innova and Tempo Traveller.",
      "Designed a clean interface for easy navigation on desktop and mobile.",
      "Added SEO metadata, a sitemap and robots.txt, and deployed it on Vercel."
    ],
    highlights: [
      { value: "4", label: "vehicle types" },
      { value: "Live", label: "on Vercel" },
      { value: "SEO", label: "ready" }
    ],
    stack: ["HTML", "CSS", "JavaScript", "SEO", "Vercel"],
    live: "https://jay-cars.vercel.app/",
    github: "",
    visual: "car"
  },
  {
    number: "02",
    name: "CeremonyGuard",
    type: "Data integrity & security · Hackathon project",
    summary: "Catches duplicate submissions and data conflicts, so only one valid record is ever kept.",
    flow: ["Record arrives", "Backend validates", "Duplicate or conflict flagged", "Clean data kept"],
    built: [
      "Developed a security-focused application that identifies duplicate records and potential data conflicts.",
      "Implemented backend validation and data-processing workflows with Python and FastAPI.",
      "Used SHA-256 fingerprints to tell a harmless retry (duplicate) from changed data (conflict).",
      "Added recovery for incomplete sessions and HMAC-SHA256 verification of the final result.",
      "Designed an interface that makes verification easier, including a timeline and a \"Why rejected?\" explanation."
    ],
    highlights: [
      { value: "46", label: "Pytest tests passing" },
      { value: "SHA-256", label: "fingerprinting" },
      { value: "1", label: "valid entry per participant" }
    ],
    stack: ["Python", "FastAPI", "Pytest", "React", "SQLite"],
    live: "",
    github: "https://github.com/vamsisinguru/ceremonyguard",
    visual: "guard"
  },
  {
    number: "03",
    name: "AI Emergency Corridor",
    type: "Emergency route assistance",
    summary: "A web platform that helps people reach emergency route information quickly.",
    flow: ["Open the platform", "See the destination", "Check the route", "Act fast"],
    built: [
      "Built a web-based emergency route assistance platform.",
      "Developed a React / Next.js frontend with a FastAPI backend.",
      "Integrated emergency destination information, including City Hospital.",
      "Used Matrix for traffic analysis of ambulance location and road conditions.",
      "Kept the interface simple and accessible for urgent situations."
    ],
    highlights: [
      { value: "Next.js", label: "frontend" },
      { value: "FastAPI", label: "backend" },
      { value: "City Hospital", label: "destination info" }
    ],
    stack: ["React", "Next.js", "FastAPI", "Python", "AI", "Traffic analysis"],
    live: "",
    github: "",
    visual: "route"
  }
];

const pythonWork = [
  { title: "Backend development", text: "Server-side logic and data validation with Python and FastAPI." },
  { title: "REST APIs", text: "Endpoints that connect the frontend to the data." },
  { title: "Full stack web apps", text: "Python backends with React.js, HTML, CSS and JavaScript frontends." },
  { title: "AI & machine learning", text: "Applying them to real problems, such as emergency routing." }
];

const skills = [
  { title: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { title: "Backend & APIs", items: ["FastAPI", "REST APIs"] },
  { title: "Frontend", items: ["React.js", "HTML", "CSS"] },
  { title: "Data & Tools", items: ["PostgreSQL", "Git", "GitHub", "Machine Learning"] }
];

const experience = [
  {
    date: "FEB 2026 — APR 2026",
    role: "Data Analyst Intern",
    place: "BIST Technologies",
    text: "Analyzed and cleaned 5K+ data records using Excel and SQL; created reports and dashboards for tracking, and identified trends to support business insights.",
    stack: ["Excel", "SQL", "Dashboards"]
  },
  {
    date: "DEC 2025 — MAR 2026",
    role: "Data Analyst Intern",
    place: "Slash Mark",
    text: "Performed data analysis using Python, Excel and SQL; developed interactive dashboards to track KPIs and business performance, and prepared visualizations and reports.",
    stack: ["Python", "Excel", "SQL"]
  },
  {
    date: "2026",
    role: "Python Full Stack Development",
    place: "Codegnan Institute",
    text: "Completed Python Full Stack Development training.",
    stack: []
  }
];

const headings: Record<StationId, { eyebrow: string; title: string }> = {
  about: { eyebrow: "ABOUT ME", title: "My Background & Approach" },
  skills: { eyebrow: "TECHNICAL EXPERTISE", title: "Skills & Technologies" },
  projects: { eyebrow: "MY WORK", title: "Featured Projects" },
  experience: { eyebrow: "MY PROFESSIONAL BACKGROUND", title: "Experience & Training" },
  achievements: { eyebrow: "ACHIEVEMENTS", title: "Achievements & Leadership" },
  resume: { eyebrow: "RESUME", title: "The short version" },
  contact: { eyebrow: "HAVE A ROLE OR PROJECT IN MIND?", title: "Let's build something useful." }
};

/* ---------- browser state ---------- */

// The open section lives in the address bar (#projects), so links and the
// browser's Back button work.
function subscribeLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("hashchange", callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("hashchange", callback);
  };
}

function goTo(hash: string) {
  window.history.pushState(null, "", hash || window.location.pathname);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function subscribeResize(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

// Keep these numbers in step with the media queries in globals.css.
function layoutFor(width: number, height: number, open: boolean, focused: boolean) {
  const compact = width < 820;
  const tall = compact && height > width;
  let insets: Insets;

  if (compact && tall) {
    insets = open
      ? { top: 96, right: 0, bottom: height * 0.68, left: 0 }
      : { top: focused ? 112 : 228, right: 4, bottom: 108, left: 4 };
  } else {
    const short = height < 560;
    const panel = open ? Math.min(560, width * 0.48) : 0;
    insets = {
      top: short ? 70 : 104,
      right: panel || 12,
      bottom: short ? 52 : open ? 40 : 112,
      left: 12
    };
  }
  return { insets, tall };
}

/* ---------- small pieces ---------- */

class SceneBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Pills({ items }: { items: string[] }) {
  return (
    <div className="pills">
      {items.map(item => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

// Animation: the ambulance meets traffic, then switches to a faster route.
function RouteDemo() {
  return (
    <svg className="route-demo" viewBox="0 0 300 120">
      <path className="street" d="M14 95H200V32H278M100 95V32H200" />
      <path className="route" d="M22 95H100" />
      <path className="route route-old" d="M100 95H200V32H270" />
      <path className="route route-new" d="M100 95V32H270" pathLength={100} />

      <g className="jam">
        <rect x="134" y="90" width="15" height="10" rx="3" />
        <rect x="153" y="90" width="15" height="10" rx="3" />
        <rect x="172" y="90" width="15" height="10" rx="3" />
      </g>

      <g className="hospital">
        <rect x="274" y="21" width="22" height="22" rx="4" />
        <path d="M285 26V38M279 32H291" />
      </g>

      <g className="ambulance">
        <rect className="ambulance-body" x="-13" y="-7.5" width="26" height="15" rx="3.5" />
        <rect className="ambulance-glass" x="6" y="-5.5" width="4" height="11" rx="1" />
        <path className="ambulance-cross" d="M-5 -4V4M-9 0H-1" />
        <circle className="siren siren-red" cx="2.5" cy="-3.5" r="2.4" />
        <circle className="siren siren-blue" cx="2.5" cy="3.5" r="2.4" />
      </g>

      <g className="status" textAnchor="middle">
        <text className="status-start" x="250" y="76">FASTEST ROUTE</text>
        <text className="status-traffic" x="250" y="76">TRAFFIC AHEAD!</text>
        <text className="status-reroute" x="250" y="76">REROUTING...</text>
        <text className="status-new" x="250" y="76">NEW ROUTE</text>
        <text className="status-done" x="250" y="76">ARRIVED</text>
      </g>
    </svg>
  );
}

function ProjectVisual({ kind }: { kind: string }) {
  // Tilts the artwork towards the mouse.
  const tilt = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - box.top) / box.height - 0.5) * -12}deg`);
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - box.left) / box.width - 0.5) * 16}deg`);
  };
  const reset = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <div className={`visual visual-${kind}`} onPointerMove={tilt} onPointerLeave={reset} aria-hidden="true">
      <div className="visual-grid" />
      <div className="visual-content">
        {kind === "car" && (
          <>
            <span className="visual-label">JAY CARS / WEB</span>
            <CarsDemo />
            <span className="visual-label">SELF DRIVE · DRIVER SERVICES · ALL INDIA</span>
          </>
        )}
        {kind === "guard" && (
          <>
            <span className="visual-label">CEREMONYGUARD / SYSTEM</span>
            <GuardDemo />
            <span className="visual-label">VERIFY · MONITOR · RECOVER</span>
          </>
        )}
        {kind === "route" && (
          <>
            <span className="visual-label">EMERGENCY CORRIDOR / ROUTING</span>
            <RouteDemo />
            <span className="visual-label">ANALYZE · ROUTE · PRIORITIZE</span>
          </>
        )}
      </div>
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="button button-quiet"
      onClick={() => {
        navigator.clipboard?.writeText(email).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      {copied ? "Copied" : "Copy email"} {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}

/* ---------- section contents (your portfolio text) ---------- */

function SectionBody({
  id,
  project,
  setProject,
  open,
  still
}: {
  id: StationId;
  project: number;
  setProject: (index: number) => void;
  open: boolean;
  still: boolean;
}) {
  switch (id) {
    case "about":
      return (
        <>
          <div className="about-top">
            <div className="about-photo-frame">
              <Image src="/profile.jpg.png" alt="Vamsi Krishna Singuru" width={360} height={360} className="about-photo" />
            </div>
            <div>
              <strong className="about-name">VAMSI KRISHNA SINGURU</strong>
              <small className="about-role">PYTHON DEVELOPER · CS GRADUATE</small>
            </div>
          </div>
          <p className="large-copy">
            I&apos;m a <span>Python developer</span> and Computer Science graduate from Parul University, turning ideas into working software.
          </p>
          <p className="body-copy">
            Python is my core focus. I use it to build backends with FastAPI, design REST APIs and connect them to responsive web interfaces, and I have completed Python Full Stack Development training at Codegnan Institute.
          </p>

          <h4 className="about-heading">What I do with Python</h4>
          <ul className="built">
            {pythonWork.map(item => (
              <li key={item.title}>
                <Check size={15} aria-hidden="true" />
                <span><strong>{item.title}.</strong> {item.text}</span>
              </li>
            ))}
          </ul>

          <h4 className="about-heading">My approach</h4>
          <ol className="flow about-flow">
            <li>Understand the problem</li>
            <li>Plan a simple solution</li>
            <li>Build it</li>
            <li>Test and improve</li>
          </ol>
          <p className="body-copy">
            I value clear problem-solving, steady learning and code that serves a purpose.
          </p>

          <div className="facts">
            <div className="card">
              <GraduationCap />
              <span>EDUCATION</span>
              <strong>B.Tech, Computer Science</strong>
              <small>Parul University · 2022–2026</small>
            </div>
            <div className="card">
              <Trophy />
              <span>HIGHLIGHT</span>
              <strong>AI Healthcare Hackathon Finalist</strong>
              <small>Reached Round 3 (Final) · 2026</small>
            </div>
            <div className="card">
              <Layers3 />
              <span>TRAINING</span>
              <strong>Python Full Stack Development</strong>
              <small>Codegnan Institute</small>
            </div>
          </div>
          <a className="text-link" href={`mailto:${email}`}>
            Get in touch <ArrowUpRight size={16} />
          </a>
        </>
      );

    case "skills":
      return (
        <>
          <div className="stack">
            {skills.map((group, i) => (
              <div className="card rise" key={group.title} style={{ animationDelay: `${i * 80}ms` }}>
                <span>0{i + 1}</span>
                <h3>{group.title}</h3>
                <Pills items={group.items} />
              </div>
            ))}
          </div>
          <p className="note">A working skill set that I continue to strengthen through projects and practice.</p>
        </>
      );

    case "projects":
      return (
        <>
          <div className="tabs" role="tablist" aria-label="Projects">
            {projects.map((item, i) => (
              <button
                type="button"
                role="tab"
                key={item.number}
                aria-selected={project === i}
                className={project === i ? "tab tab-on" : "tab"}
                onClick={() => setProject(i)}
              >
                <small>{item.number}</small>
                {item.name}
              </button>
            ))}
          </div>
          {projects.map((item, i) => (
            <article className="project rise" role="tabpanel" hidden={project !== i} key={item.number}>
              <ProjectVisual kind={item.visual} />
              <div className="project-type">{item.type}</div>
              <h3>{item.name}</h3>
              <p className="project-summary">{item.summary}</p>

              <div className="highlights">
                {item.highlights.map(fact => (
                  <div key={fact.label}>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>

              <h4>How it works</h4>
              <ol className="flow">
                {item.flow.map(stepName => (
                  <li key={stepName}>{stepName}</li>
                ))}
              </ol>

              <h4>What I built</h4>
              <ul className="built">
                {item.built.map(line => (
                  <li key={line}>
                    <Check size={14} aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>

              <h4>Built with</h4>
              <Pills items={item.stack} />
              <div className="project-links">
                {item.live && (
                  <a href={item.live} target="_blank" rel="noreferrer">
                    Live website <ExternalLink size={15} />
                  </a>
                )}
                {item.github && (
                  <a href={item.github} target="_blank" rel="noreferrer">
                    GitHub <Github size={15} />
                  </a>
                )}
                {!item.live && !item.github && <span>Demo / repository link not provided</span>}
              </div>
            </article>
          ))}
        </>
      );

    case "experience":
      return (
        <div className="timeline">
          {experience.map((item, i) => (
            <article className="timeline-item rise" key={item.place} style={{ animationDelay: `${i * 90}ms` }}>
              <div className="timeline-date">{item.date}</div>
              <h3>{item.role}</h3>
              <span className="timeline-place">{item.place}</span>
              <p>{item.text}</p>
              {item.stack.length > 0 && <Pills items={item.stack} />}
            </article>
          ))}
        </div>
      );

    case "achievements":
      return <Achievements open={open} still={still} />;

    case "resume":
      return (
        <>
          <p className="body-copy">
            Python-focused developer interested in building useful web applications, backend services and thoughtful digital experiences.
          </p>
          <div className="actions">
            <a className="button button-primary" href={resume} target="_blank" rel="noreferrer">
              View resume <ArrowUpRight size={17} />
            </a>
            <a className="button button-quiet" href={resume} download>
              Download PDF <Download size={16} />
            </a>
          </div>
        </>
      );

    case "contact":
      return (
        <>
          <p className="body-copy">
            I&apos;m interested in Python development and software engineering opportunities. If my work looks relevant to your team, I&apos;d be glad to connect.
          </p>
          <div className="actions">
            <a className="button button-primary" href={`mailto:${email}?subject=Software%20Development%20Opportunity`}>
              Say hello <ArrowUpRight size={17} />
            </a>
            <CopyEmail />
          </div>
          <div className="stack contact-links">
            <a className="card" href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> <span>WhatsApp · {phoneText}</span>
            </a>
            <a className="card" href={`tel:${phone}`}>
              <Phone size={18} /> <span>Call · {phoneText}</span>
            </a>
            <a className="card" href={`mailto:${email}`}>
              <Mail size={18} /> <span>{email}</span>
            </a>
            <a className="card" href={linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} /> <span>linkedin.com/in/vamsisinguru</span>
            </a>
            <a className="card" href={github} target="_blank" rel="noreferrer">
              <Github size={18} /> <span>github.com/vamsisinguru</span>
            </a>
          </div>
        </>
      );
  }
}

/* ---------- the page ---------- */

export default function Portfolio() {
  const hash = useSyncExternalStore(subscribeLocation, () => window.location.hash, () => "");
  const viewport = useSyncExternalStore(
    subscribeResize,
    () => `${window.innerWidth}x${window.innerHeight}`,
    () => "1280x800"
  );
  const active = STATIONS.find(s => `#${s.id}` === hash)?.id ?? null;
  const activeIndex = STATIONS.findIndex(s => s.id === active);

  const [hovered, setHovered] = useState<StationId | null>(null);
  const [focus, setFocus] = useState<number | null>(null); // phone "swipe" position
  const [project, setProject] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const still = useReducedMotion() ?? false;

  const [width, height] = viewport.split("x").map(Number);
  const focusId = focus === null ? null : STATIONS[focus].id;
  const { insets, tall } = layoutFor(width, height, active !== null, focusId !== null);

  const closeButton = useRef<HTMLButtonElement>(null);
  const panelBody = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const swipeStart = useRef<number | null>(null);

  const open = useCallback((id: StationId) => {
    if (!window.location.hash) opener.current = document.activeElement as HTMLElement;
    setMenuOpen(false);
    setHovered(null);
    goTo(`#${id}`);
  }, []);

  const close = useCallback(() => {
    goTo("");
    opener.current?.focus({ preventScroll: true });
  }, []);

  const step = (by: number) =>
    setFocus(current => {
      if (current === null) return by > 0 ? 0 : STATIONS.length - 1;
      return (current + by + STATIONS.length) % STATIONS.length;
    });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      if (window.location.hash) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (!active) return;
    panelBody.current?.scrollTo({ top: 0 });
    closeButton.current?.focus({ preventScroll: true });
  }, [active]);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
  }, [hovered]);

  const next = STATIONS[(activeIndex + 1) % STATIONS.length];

  return (
    <main className={active ? "app app-open" : "app"}>
      <div
        className="scene"
        aria-hidden="true"
        onPointerDown={e => {
          swipeStart.current = e.pointerType === "touch" ? e.clientX : null;
        }}
        onPointerUp={e => {
          if (swipeStart.current === null || active) return;
          const moved = e.clientX - swipeStart.current;
          if (Math.abs(moved) > 55) step(moved < 0 ? 1 : -1);
        }}
      >
        <SceneBoundary onError={() => setFailed(true)}>
          <MapScene
            active={active}
            focus={focusId}
            hovered={hovered}
            project={project}
            insets={insets}
            tall={tall}
            still={still}
            onSelect={open}
            onHover={setHovered}
            onReady={() => setReady(true)}
          />
        </SceneBoundary>
      </div>

      {!ready && !failed && (
        <div className="loader" role="status">
          <i />
          LOADING 3D MAP
        </div>
      )}

      {failed && (
        <div className="fallback">
          <p>The 3D map can&apos;t run on this device. Choose a section:</p>
          {STATIONS.map(s => (
            <button type="button" key={s.id} onClick={() => open(s.id)}>{s.label}</button>
          ))}
        </div>
      )}

      <header className="topbar">
        <div className="brand">
          <button type="button" className="brand-home" onClick={() => { setFocus(null); if (active) close(); }}>
            <strong>VAMSI KRISHNA SINGURU</strong>
            <small>PYTHON FULL STACK DEVELOPER</small>
          </button>
          <p className="brand-contact">
            <a href={`mailto:${email}`}>Mail: {email}</a>
            <a href={`tel:${phone}`}>Phone: {phoneText}</a>
          </p>
        </div>

        <nav className="nav" aria-label="Sections">
          {STATIONS.map(s => (
            <button
              type="button"
              key={s.id}
              aria-current={active === s.id ? "page" : undefined}
              onClick={() => open(s.id)}
              onPointerEnter={() => setHovered(s.id)}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setHovered(s.id)}
              onBlur={() => setHovered(null)}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {menuOpen && (
        <nav className="menu" aria-label="Sections menu">
          {STATIONS.map((s, i) => (
            <button type="button" key={s.id} className="rise" style={{ animationDelay: `${i * 45}ms` }} onClick={() => open(s.id)}>
              <small>0{i + 1}</small>
              {s.label}
              <ArrowUpRight size={18} />
            </button>
          ))}
          <div className="menu-links">
            <a href={resume} target="_blank" rel="noreferrer">Resume</a>
            <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${email}`}>Email</a>
          </div>
        </nav>
      )}

      {!active && (
        <motion.div
          className={focusId ? "intro intro-focused" : "intro"}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="availability">
            <i /> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES
          </span>
          <h1>
            I build things for the <em>real world.</em>
          </h1>
          <div className="actions">
            <button type="button" className="button button-primary" onClick={() => open("projects")}>
              Explore my work <ArrowUpRight size={16} />
            </button>
            <a className="button button-quiet" href={resume} target="_blank" rel="noreferrer">
              View resume <ArrowDown size={15} />
            </a>
          </div>
          <p>
            <MapPin size={12} /> Vizag, India · Python · Full Stack · Software
          </p>
        </motion.div>
      )}

      {!active && (
        <footer className="socials">
          <span>© {new Date().getFullYear()}</span>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <Linkedin size={13} /></a>
          <a href={github} target="_blank" rel="noreferrer">GitHub <Github size={13} /></a>
          <a href={`mailto:${email}`}>Email <Mail size={13} /></a>
        </footer>
      )}

      {!active && (
        <div className="dock">
          <span>{focus === null ? "Tap an object, or use the arrows" : `${focus + 1} / ${STATIONS.length}`}</span>
          <div>
            <button type="button" aria-label="Previous section" onClick={() => step(-1)}>
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="dock-open"
              onClick={() => (focusId ? open(focusId) : setFocus(0))}
            >
              {focus === null ? "Start the tour" : `Open ${STATIONS[focus].label}`}
              <ArrowUpRight size={16} />
            </button>
            <button type="button" aria-label="Next section" onClick={() => step(1)}>
              <ChevronRight size={20} />
            </button>
            {focus !== null && (
              <button type="button" aria-label="Show the whole map" onClick={() => setFocus(null)}>
                <MapIcon size={18} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* All sections are always in the page (good for search engines and
          screen readers); only the chosen one is shown. */}
      <aside className="panel" aria-label="Section details">
        <div className="panel-top">
          <span className="eyebrow">
            {active && (
              <>
                <b>0{activeIndex + 1}</b>
                <i />
                {headings[active].eyebrow}
              </>
            )}
          </span>
          <button type="button" ref={closeButton} className="close" aria-label="Back to the map" onClick={close}>
            <X size={19} />
          </button>
        </div>
        <div className="panel-body" ref={panelBody}>
          {STATIONS.map(s => (
            <section key={s.id} hidden={active !== s.id} aria-labelledby={`title-${s.id}`}>
              <h2 id={`title-${s.id}`}>{headings[s.id].title}</h2>
              <SectionBody id={s.id} project={project} setProject={setProject} open={active === s.id} still={still} />
            </section>
          ))}
          {active && (
            <button type="button" className="next" onClick={() => open(next.id)}>
              <span>NEXT</span>
              {next.label}
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </aside>
    </main>
  );
}
