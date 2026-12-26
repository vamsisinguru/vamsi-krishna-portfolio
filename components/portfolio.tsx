"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Github,
  Linkedin, Mail, MapPin, Menu, X, Code2, Database, Layers3,
  ExternalLink, Terminal, BriefcaseBusiness, GraduationCap, Trophy
} from "lucide-react";

const email = "vamsisinguru40@gmail.com";

const projects = [
  {
    number: "01",
    name: "Jay Cars",
    type: "Travel & car rental services",
    description:
      "A responsive car-rental website presenting vehicle listings, services, navigation and contact information. Includes SEO metadata, a sitemap and robots.txt.",
    stack: ["HTML", "CSS", "JavaScript", "SEO"],
    live: "https://jay-cars.vercel.app/",
    github: "",
    visual: "car"
  },
  {
    number: "02",
    name: "CeremonyGuard",
    type: "AI healthcare hackathon project",
    description:
      "A system developed for duplicate detection and conflict management, with data recovery, monitoring and cryptographic verification. Backend functionality was built and tested using Python and FastAPI.",
    stack: ["Python", "FastAPI", "Backend"],
    live: "",
    github: "https://github.com/vamsisinguru/ceremonyguard",
    visual: "guard"
  },
  {
    number: "03",
    name: "AI Emergency Corridor",
    type: "Emergency traffic management",
    description:
      "An AI-based emergency-routing project using Matrix for traffic analysis. The project analyzes ambulance location and traffic conditions to optimize routes and traffic priority.",
    stack: ["AI", "Python", "Traffic analysis"],
    live: "",
    github: "",
    visual: "route"
  }
];

const skills = [
  { title: "Programming", items: ["Python", "JavaScript", "SQL"] },
  { title: "Backend & APIs", items: ["FastAPI", "REST APIs"] },
  { title: "Frontend", items: ["React.js", "HTML", "CSS"] },
  { title: "Data & Tools", items: ["PostgreSQL", "Git", "GitHub", "Machine Learning"] }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } }
};

function SectionHeading({ eyebrow, title, index }: { eyebrow: string; title: string; index: string }) {
  return (
    <div className="section-heading">
      <div className="eyebrow"><span>{index}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>VK<span>.</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={14} /></a>
        </nav>
      </header>

      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="availability">
            <span className="status-dot" /> OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES
          </motion.div>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="hero-kicker">
            HELLO, I&apos;M VAMSI KRISHNA
          </motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>
            I build things<br />for the <em>real world.</em>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} className="hero-description">
            Python-focused developer interested in building useful web applications,
            backend services and thoughtful digital experiences.
          </motion.p>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-quiet" href="/Vamsi-Krishna-Resume.pdf" target="_blank" rel="noreferrer">View resume <ArrowDown size={16} /></a>
          </motion.div>
          <div className="hero-meta">
            <span><MapPin size={14} /> Vizag, India</span>
            <span className="meta-divider" />
            <span>Python · Full Stack · Software</span>
          </div>
        </div>

        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9 }}>
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="code-window">
            <div className="window-top"><div><b /><b /><b /></div><span>vamsi.py</span><span className="window-dots">•••</span></div>
            <div className="code-lines">
              <p><span className="line-no">01</span><span className="code-purple">class</span> <span className="code-green">Developer</span>:</p>
              <p><span className="line-no">02</span>&nbsp;&nbsp;<span className="code-purple">def</span> <span className="code-blue">build</span>(self):</p>
              <p><span className="line-no">03</span>&nbsp;&nbsp;&nbsp;&nbsp;ideas = <span className="code-orange">&quot;real problems&quot;</span></p>
              <p><span className="line-no">04</span>&nbsp;&nbsp;&nbsp;&nbsp;skills = [<span className="code-orange">&quot;Python&quot;</span>,</p>
              <p><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-orange">&quot;APIs&quot;</span>, <span className="code-orange">&quot;Web&quot;</span>]</p>
              <p><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-purple">return</span> ideas, skills<span className="cursor">_</span></p>
            </div>
            <div className="window-footer"><span><i /> Python 3</span><span>UTF-8</span></div>
          </div>
          <div className="floating-tag tag-python"><Terminal size={14} /> Python</div>
          <div className="floating-tag tag-api"><Code2 size={14} /> API-driven</div>
          <div className="art-caption">CURIOUS BY NATURE. BUILT TO LEARN.</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip">
        <div className="page-wrap strip-inner">
          <span>FOCUSED ON</span>
          <strong>Clean code</strong><i /><strong>Useful products</strong><i /><strong>Continuous learning</strong>
        </div>
      </section>

      <section className="section page-wrap about-section" id="about">
        <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Developer mindset.<br />Practical approach." />
        <div className="about-grid">
          <div className="about-lead">
            <p className="large-copy">I&apos;m a Computer Science graduate from <span>Parul University</span>, interested in turning ideas into working software.</p>
            <p className="body-copy">My experience spans data analysis internships and hands-on project work. I enjoy working with Python, building backend functionality, and creating responsive web experiences. I value clear problem-solving, steady learning and code that serves a purpose.</p>
            <a className="text-link" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-facts">
            <div className="fact-card"><GraduationCap /><span>EDUCATION</span><strong>B.Tech, Computer Science</strong><small>Parul University · 2022–2026</small></div>
            <div className="fact-card"><Trophy /><span>HIGHLIGHT</span><strong>AI Healthcare Hackathon Finalist</strong><small>Reached Round 3 (Final) · 2026</small></div>
            <div className="fact-card"><Layers3 /><span>TRAINING</span><strong>Python Full Stack Development</strong><small>Codegnan Institute</small></div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="page-wrap">
          <SectionHeading index="02" eyebrow="WHAT I WORK WITH" title="Tools for making<br />ideas work." />
          <div className="skills-grid">
            {skills.map((group, i) => (
              <motion.div className="skill-card" key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp}>
                <span className="skill-index">0{i + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.div>
            ))}
          </div>
          <p className="skills-note">A working skill set that I continue to strengthen through projects and practice.</p>
        </div>
      </section>

      <section className="section page-wrap projects-section" id="projects">
        <SectionHeading index="03" eyebrow="SELECTED WORK" title="Projects with<br />a purpose." />
        <div className="projects-list">
          {projects.map((project, i) => (
            <motion.article className="project-card" key={project.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }} variants={fadeUp}>
              <div className={`project-visual visual-${project.visual}`}>
                <div className="visual-grid" />
                {project.visual === "car" && <div className="visual-content"><span className="visual-label">JAY CARS / WEB</span><div className="car-shape"><div /><i /><b /></div><span className="visual-bottom">TRAVEL · COMFORT · SERVICE</span></div>}
                {project.visual === "guard" && <div className="visual-content"><span className="visual-label">CEREMONYGUARD / SYSTEM</span><div className="shield-shape">✓</div><span className="visual-bottom">VERIFY · MONITOR · RECOVER</span></div>}
                {project.visual === "route" && <div className="visual-content"><span className="visual-label">EMERGENCY CORRIDOR / ROUTING</span><div className="route-map"><span /><span /><span /><b>+</b></div><span className="visual-bottom">ANALYZE · ROUTE · PRIORITIZE</span></div>}
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-info">
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live website <ExternalLink size={14} /></a>}
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub <Github size={14} /></a>}
                  {!project.live && !project.github && <span className="link-unavailable">Demo / repository link not provided</span>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="page-wrap">
          <SectionHeading index="04" eyebrow="WHERE I HAVE CONTRIBUTED" title="Experience &amp;<br />learning." />
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-date">FEB 2026 — APR 2026</div>
              <div className="timeline-marker" />
              <div className="timeline-content"><div className="timeline-top"><h3>Data Analyst Intern</h3><span>BIST Technologies</span></div><p>Analyzed and cleaned 5K+ data records using Excel and SQL; created reports and dashboards for tracking, and identified trends to support business insights.</p><div className="project-stack"><span>Excel</span><span>SQL</span><span>Dashboards</span></div></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">DEC 2025 — MAR 2026</div>
              <div className="timeline-marker" />
              <div className="timeline-content"><div className="timeline-top"><h3>Data Analyst Intern</h3><span>Slash Mark</span></div><p>Performed data analysis using Python, Excel and SQL; developed interactive dashboards to track KPIs and business performance, and prepared visualizations and reports.</p><div className="project-stack"><span>Python</span><span>Excel</span><span>SQL</span></div></div>
            </article>
            <article className="timeline-item">
              <div className="timeline-date">2026</div>
              <div className="timeline-marker" />
              <div className="timeline-content"><div className="timeline-top"><h3>Python Full Stack Development</h3><span>Codegnan Institute</span></div><p>Completed Python Full Stack Development training.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section recognition-section page-wrap">
        <div className="recognition-card">
          <div><div className="eyebrow"><span>05</span><i /> RECOGNITION</div><h2>Progress is built<br />one project at a time.</h2></div>
          <div className="recognition-list">
            <div><Trophy /><p><strong>AI Healthcare Hackathon — Finalist</strong><span>Reached Round 3 (Final) as an individual participant · September 2026</span></p></div>
            <div><BriefcaseBusiness /><p><strong>Team Lead — Go Cricket</strong><span>Led a 4-member team developing a real-time cricket analytics platform.</span></p></div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="page-wrap contact-inner">
          <div className="eyebrow"><span>06</span><i /> HAVE A ROLE OR PROJECT IN MIND?</div>
          <h2>Let&apos;s build<br /><em>something useful.</em></h2>
          <p>I&apos;m interested in Python development and software engineering opportunities. If my work looks relevant to your team, I&apos;d be glad to connect.</p>
          <a className="button button-primary contact-button" href={`mailto:${email}?subject=Software%20Development%20Opportunity`}>Say hello <ArrowUpRight size={17} /></a>
          <div className="contact-bottom">
            <a href={`mailto:${email}`}><Mail size={15} /> {email}</a>
            <div className="social-links">
              <a href="https://linkedin.com/in/vamsisinguru" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href="https://github.com/vamsisinguru" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer page-wrap">
        <a className="brand" href="#home">VK<span>.</span></a>
        <span>Designed & built with care.</span>
        <span>© {new Date().getFullYear()} Vamsi Krishna</span>
      </footer>
    </main>
  );
}
