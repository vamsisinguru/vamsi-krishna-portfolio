"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Menu,
  MessageCircle,
  Trophy,
  X
} from "lucide-react";
import Achievements from "./achievements";
import BrickGame from "./brick-game";
import CarsDemo from "./cars-demo";
import GuardDemo from "./guard-demo";
import ParticlePortrait from "./particle-portrait";
import { Heading, PageWipe, Reveal, Unveil } from "./transitions";
import {
  email,
  experience,
  fullName,
  github,
  linkedin,
  phone,
  phoneText,
  projects,
  pythonWork,
  resume,
  sections,
  skills,
  whatsapp
} from "./content";

// How long the name animation lasts before the page appears (milliseconds).
const INTRO_TIME = 2300;

/* ---------- small pieces ---------- */

function Pills({ items }: { items: string[] }) {
  return (
    <div className="pills">
      {items.map(item => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

// The opening screen: a dot, then your name. Click to skip it.
function Intro() {
  const [skipped, setSkipped] = useState(false);
  if (skipped) return null;
  return (
    <div className="opening" aria-hidden="true" onClick={() => setSkipped(true)}>
      <i />
      <p>
        {[..."VAMSI KRISHNA"].map((letter, i) => (
          <span key={i} style={{ animationDelay: `${450 + i * 60}ms` }}>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
      </p>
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

/* ---------- the page ---------- */

export default function Portfolio() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const still = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();

  // As you scroll away from the opening screen, the portrait and title drift apart.
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress: leaving } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const artY = useTransform(leaving, [0, 1], [0, 180]);
  const artScale = useTransform(leaving, [0, 1], [1, 1.12]);
  const artFade = useTransform(leaving, [0, 0.9], [1, 0.1]);
  const textY = useTransform(leaving, [0, 1], [0, -110]);
  const textFade = useTransform(leaving, [0, 0.65], [1, 0]);

  // Highlights the link for the section in the middle of the screen.
  useEffect(() => {
    const watcher = new IntersectionObserver(
      entries => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) watcher.observe(element);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      watcher.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const links = sections.map(s => (
    <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} onClick={() => setMenuOpen(false)}>
      {s.label}
    </a>
  ));

  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <PageWipe />

      <header className={active === "home" ? "topbar" : "topbar topbar-solid"}>
        <div className="brand">
          <a className="brand-home" href="#home">{fullName}</a>
          <p className="brand-contact">
            <a href={`mailto:${email}`}>Mail: {email}</a>
            <a href={`tel:${phone}`}>Phone: {phoneText}</a>
          </p>
        </div>

        <motion.nav className="nav" aria-label="Sections" layoutRoot>
          {sections.map(s => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
              {s.label}
              {active === s.id && <motion.i layoutId="nav-line" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            </a>
          ))}
        </motion.nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <motion.i className="progress" style={{ scaleX: scrollYProgress }} />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            data-reveal
            className="menu"
            aria-label="Sections menu"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {links}
            <a href={resume} target="_blank" rel="noreferrer">Resume</a>
          </motion.nav>
        )}
      </AnimatePresence>

      <main>
        <section id="home" className="hero" ref={hero}>
          <motion.div data-reveal className="hero-art" style={{ y: artY, scale: artScale, opacity: artFade }}>
            <ParticlePortrait delay={INTRO_TIME} />
          </motion.div>
          <motion.div data-reveal className="hero-text" style={{ y: textY, opacity: textFade }}>
            <h1>
              <span className="sr-only">{fullName}, Portfolio</span>
              {[..."PORTFOLIO"].map((letter, i) => (
                <span className="letter" aria-hidden="true" key={i} style={{ "--i": i } as CSSProperties}>
                  {letter}
                </span>
              ))}
            </h1>
            <div className="hero-row">
              <div>
                <p className="hero-role"><b>Python</b> <em>Full Stack Developer</em></p>
                <p className="hero-line">I build things for the real world.</p>
              </div>
              <div className="hero-side">
                <span className="availability"><i /> Open to software development opportunities</span>
                <div className="actions">
                  <a className="button button-primary" href="#projects">
                    See my work <ArrowDown size={15} />
                  </a>
                  <a className="button button-quiet" href={resume} target="_blank" rel="noreferrer">
                    View resume <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="about" className="block">
          <div className="split">
            <Heading eyebrow="ABOUT ME" title="Intro" />
            <Reveal className="panel" delay={0.1} from="right">
              <p className="large-copy">
                I&apos;m a <span>Python developer</span> and Computer Science graduate from Parul University, turning ideas into working software.
              </p>
              <p className="body-copy">
                Python is my core focus. I use it to build backends with FastAPI, design REST APIs and connect them to responsive web interfaces, and I have completed Python Full Stack Development training at Codegnan Institute.
              </p>
              <h3 className="small-heading">My approach</h3>
              <ol className="flow">
                <li>Understand the problem</li>
                <li>Plan a simple solution</li>
                <li>Build it</li>
                <li>Test and improve</li>
              </ol>
              <p className="body-copy">I value clear problem-solving, steady learning and code that serves a purpose.</p>
            </Reveal>
          </div>

          <div className="about-grid">
            <Reveal className="photo" from="left">
              <Image src="/profile.jpg" alt={fullName} width={1086} height={1448} sizes="(max-width: 819px) 90vw, 320px" />
            </Reveal>
            <Reveal className="facts" delay={0.1}>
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
            </Reveal>
          </div>
        </section>

        <section id="skills" className="block">
          <span className="eyebrow">THE STACK</span>
          <div className="skill-grid">
            {skills.map((group, i) => (
              <Reveal className="card" delay={i * 0.08} key={group.title}>
                <span>0{i + 1}</span>
                <h3>{group.title}</h3>
                <Pills items={group.items} />
              </Reveal>
            ))}
          </div>
          <p className="note">A working skill set that I continue to strengthen through projects and practice.</p>

          <Heading eyebrow="WHAT I DO WITH PYTHON" title="What I can do" />
          <ol className="rows">
            {pythonWork.map((item, i) => (
              <li key={item.title}>
                <Reveal className="row" delay={i * 0.08} from="left">
                  <small>0{i + 1}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="block">
          <Heading eyebrow="MY WORK" title="Featured projects" />
          {projects.map(item => (
            <article className="project" key={item.number}>
              <div className="project-art">
                <Unveil>
                  <ProjectVisual kind={item.visual} />
                </Unveil>
                <div className="highlights">
                  {item.highlights.map(fact => (
                    <div key={fact.label}>
                      <strong>{fact.value}</strong>
                      <span>{fact.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Reveal className="project-text" delay={0.15}>
                <span className="eyebrow">{item.number} · {item.type}</span>
                <h3 className="glitch" data-text={item.name}>{item.name}</h3>
                <p className="project-summary">{item.summary}</p>

                <h4 className="small-heading">How it works</h4>
                <ol className="flow">
                  {item.flow.map(stepName => (
                    <li key={stepName}>{stepName}</li>
                  ))}
                </ol>

                <h4 className="small-heading">What I built</h4>
                <ul className="built">
                  {item.built.map(line => (
                    <li key={line}>
                      <Check size={14} aria-hidden="true" />
                      {line}
                    </li>
                  ))}
                </ul>

                <h4 className="small-heading">Built with</h4>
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
              </Reveal>
            </article>
          ))}
        </section>

        <section id="experience" className="block">
          <Heading eyebrow="MY PROFESSIONAL BACKGROUND" title="Experience & training" />
          <ol className="rows">
            {experience.map(item => (
              <li key={item.place}>
                <Reveal className="row row-job" from="left">
                  <small>{item.date}</small>
                  <div>
                    <h3>{item.role}</h3>
                    <span className="place">{item.place}</span>
                  </div>
                  <div>
                    <p>{item.text}</p>
                    {item.stack.length > 0 && <Pills items={item.stack} />}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section id="achievements" className="block">
          <Heading eyebrow="ACHIEVEMENTS & LEADERSHIP" title="Achievements" />
          <Achievements still={still} />
        </section>

        <section id="play" className="block block-center">
          <Heading eyebrow="TAKE A BREAK" title="Clear the wall" />
          <p className="body-copy">Move the paddle with your mouse, your finger or the arrow keys.</p>
          <BrickGame />
        </section>

        <section id="resume" className="block">
          <Reveal className="resume-band">
            <div>
              <span className="eyebrow">RESUME</span>
              <h2>The short version</h2>
              <p className="body-copy">
                Python-focused developer interested in building useful web applications, backend services and thoughtful digital experiences.
              </p>
            </div>
            <div className="actions">
              <a className="button button-primary" href={resume} target="_blank" rel="noreferrer">
                View resume <ArrowUpRight size={17} />
              </a>
              <a className="button button-quiet" href={resume} download>
                Download PDF <Download size={16} />
              </a>
            </div>
          </Reveal>
        </section>

        <section id="contact" className="block contact">
          <Reveal>
            <span className="availability"><i /> Have a role or project in mind?</span>
            <h2>
              Let&apos;s build <em>something</em> useful.
            </h2>
            <p className="body-copy">
              I&apos;m interested in Python development and software engineering opportunities. If my work looks relevant to your team, I&apos;d be glad to connect.
            </p>
            <div className="actions">
              <a className="button button-primary" href={`mailto:${email}?subject=Software%20Development%20Opportunity`}>
                Send an email <ArrowUpRight size={17} />
              </a>
              <CopyEmail />
            </div>
          </Reveal>

          <Reveal className="panel contact-card" delay={0.1}>
            <a href={`mailto:${email}`}>
              <span>EMAIL</span>
              {email}
            </a>
            <a href={`tel:${phone}`}>
              <span>PHONE</span>
              {phoneText}
            </a>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <span>WHATSAPP</span>
              Message me <MessageCircle size={15} />
            </a>
            <div>
              <span>BASED IN</span>
              Vizag, India
            </div>
            <div>
              <span>ELSEWHERE</span>
              <p className="elsewhere">
                <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
                <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {fullName}</span>
        <a href="#home">
          Back to top <ArrowUp size={14} />
        </a>
      </footer>
    </MotionConfig>
  );
}
