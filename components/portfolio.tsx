"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Layers3,
  ExternalLink,
  BriefcaseBusiness,
  GraduationCap,
  Trophy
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
  {
    title: "Data & Tools",
    items: ["PostgreSQL", "Git", "GitHub", "Machine Learning"]
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const }
  }
};

function SectionHeading({
  eyebrow,
  title,
  index
}: {
  eyebrow: string;
  title: string;
  index: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">
        <span>{index}</span>
        <i />
        {eyebrow}
      </div>
      <h2>{title}</h2>
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header page-wrap">
        <a className="brand" href="#home" onClick={closeMenu}>
          VK<span>.</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className="status-dot" />
            OPEN TO SOFTWARE DEVELOPMENT OPPORTUNITIES
          </motion.div>

          <motion.p
            className="hero-kicker"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            HELLO, I'M VAMSI KRISHNA
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            I build things
            <br />
            for the <em>real world.</em>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            Python-focused developer interested in building useful web
            applications, backend services and thoughtful digital experiences.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a
              className="button button-quiet"
              href="/Vamsi-Krishna-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View resume <ArrowDown size={16} />
            </a>
          </motion.div>

          <div className="hero-meta">
            <span><MapPin size={14} /> Vizag, India</span>
            <span className="meta-divider" />
            <span>Python · Full Stack · Software</span>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-decoration-core">
            <span>VK</span>
            <i />
            <small>BUILD · LEARN · CREATE</small>
          </div>
          <span className="decoration-tag tag-one">PYTHON</span>
          <span className="decoration-tag tag-two">SOFTWARE</span>
          <span className="decoration-tag tag-three">DEVELOPMENT</span>
        </div>

        <a className="scroll-cue" href="#about">
          <span /> SCROLL TO EXPLORE
        </a>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div className="page-wrap strip-inner">
          <span>FOCUSED ON</span>
          <strong>Clean code</strong><i />
          <strong>Useful products</strong><i />
          <strong>Continuous learning</strong>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section page-wrap about-section" id="about">
        <SectionHeading
          index="01"
          eyebrow="ABOUT ME"
          title="My Background & Approach"
        />

        <div className="about-grid">
          <motion.div
            className="about-profile"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="about-photo-frame">
              <img
                src="/profile.jpg.png"
                alt="Vamsi Krishna"
                className="about-photo"
              />
            </div>
            <span className="about-photo-caption">VAMSI KRISHNA</span>
            <small>COMPUTER SCIENCE GRADUATE</small>
          </motion.div>

          <div className="about-lead">
            <p className="large-copy">
              I'm a Computer Science graduate from
              <span> Parul University</span>, interested in turning ideas into
              working software.
            </p>

            <p className="body-copy">
              My experience spans data analysis internships and hands-on
              project work. I enjoy working with Python, building backend
              functionality, and creating responsive web experiences. I value
              clear problem-solving, steady learning and code that serves a
              purpose.
            </p>

            <a className="text-link" href={`mailto:${email}`}>
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-facts">
            <div className="fact-card">
              <GraduationCap />
              <span>EDUCATION</span>
              <strong>B.Tech, Computer Science</strong>
              <small>Parul University · 2022–2026</small>
            </div>

            <div className="fact-card">
              <Trophy />
              <span>HIGHLIGHT</span>
              <strong>AI Healthcare Hackathon Finalist</strong>
              <small>Reached Round 3 (Final) · 2026</small>
            </div>

            <div className="fact-card">
              <Layers3 />
              <span>TRAINING</span>
              <strong>Python Full Stack Development</strong>
              <small>Codegnan Institute</small>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="page-wrap">
          <SectionHeading
            index="02"
            eyebrow="TECHNICAL EXPERTISE"
            title="Skills & Technologies"
          />

          <div className="skills-grid">
            {skills.map((group, i) => (
              <motion.div
                className="skill-card"
                key={group.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
              >
                <span className="skill-index">0{i + 1}</span>
                <h3>{group.title}</h3>
                <div className="skill-pills">
                  {group.items.map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <p className="skills-note">
            A working skill set that I continue to strengthen through projects
            and practice.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section page-wrap projects-section" id="projects">
        <SectionHeading
          index="03"
          eyebrow="MY WORK"
          title="Featured Projects"
        />

        <div className="projects-list">
          {projects.map(project => (
            <motion.article
              className="project-card"
              key={project.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
            >
              <div className={`project-visual visual-${project.visual}`}>
                <div className="visual-grid" />

                {project.visual === "car" && (
                  <div className="visual-content">
                    <span className="visual-label">JAY CARS / WEB</span>
                    <div className="car-shape"><div /><i /><b /></div>
                    <span className="visual-bottom">
                      TRAVEL · COMFORT · SERVICE
                    </span>
                  </div>
                )}

                {project.visual === "guard" && (
                  <div className="visual-content">
                    <span className="visual-label">CEREMONYGUARD / SYSTEM</span>
                    <div className="shield-shape">✓</div>
                    <span className="visual-bottom">
                      VERIFY · MONITOR · RECOVER
                    </span>
                  </div>
                )}

                {project.visual === "route" && (
                  <div className="visual-content">
                    <span className="visual-label">
                      EMERGENCY CORRIDOR / ROUTING
                    </span>
                    <div className="route-map">
                      <span /><span /><span /><b>+</b>
                    </div>
                    <span className="visual-bottom">
                      ANALYZE · ROUTE · PRIORITIZE
                    </span>
                  </div>
                )}

                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-info">
                <div className="project-type">{project.type}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-stack">
                  {project.stack.map(tag => <span key={tag}>{tag}</span>)}
                </div>

                <div className="project-links">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Live website <ExternalLink size={14} />
                    </a>
                  )}

                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub <Github size={14} />
                    </a>
                  )}

                  {!project.live && !project.github && (
                    <span className="link-unavailable">
                      Demo / repository link not provided
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section experience-section" id="experience">
        <div className="page-wrap">
          <SectionHeading
            index="04"
            eyebrow="MY PROFESSIONAL BACKGROUND"
            title="Experience & Training"
          />

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-date">FEB 2026 — APR 2026</div>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3>Data Analyst Intern</h3>
                  <span>BIST Technologies</span>
                </div>
                <p>
                  Analyzed and cleaned 5K+ data records using Excel and SQL;
                  created reports and dashboards for tracking, and identified
                  trends to support business insights.
                </p>
                <div className="project-stack">
                  <span>Excel</span><span>SQL</span><span>Dashboards</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">DEC 2025 — MAR 2026</div>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3>Data Analyst Intern</h3>
                  <span>Slash Mark</span>
                </div>
                <p>
                  Performed data analysis using Python, Excel and SQL;
                  developed interactive dashboards to track KPIs and business
                  performance, and prepared visualizations and reports.
                </p>
                <div className="project-stack">
                  <span>Python</span><span>Excel</span><span>SQL</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">2026</div>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="timeline-top">
                  <h3>Python Full Stack Development</h3>
                  <span>Codegnan Institute</span>
                </div>
                <p>Completed Python Full Stack Development training.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* RECOGNITION */}
      <section className="section recognition-section page-wrap">
        <div className="recognition-card">
          <div>
            <div className="eyebrow">
              <span>05</span><i /> RECOGNITION
            </div>
            <h2>Progress is built<br />one project at a time.</h2>
          </div>

          <div className="recognition-list">
            <div>
              <Trophy />
              <p>
                <strong>AI Healthcare Hackathon — Finalist</strong>
                <span>
                  Reached Round 3 (Final) as an individual participant ·
                  September 2026
                </span>
              </p>
            </div>

            <div>
              <BriefcaseBusiness />
              <p>
                <strong>Team Lead — Go Cricket</strong>
                <span>
                  Led a 4-member team developing a real-time cricket analytics
                  platform.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="page-wrap contact-inner">
          <div className="eyebrow">
            <span>06</span><i /> HAVE A ROLE OR PROJECT IN MIND?
          </div>

          <h2>Let's build<br /><em>something useful.</em></h2>

          <p>
            I'm interested in Python development and software engineering
            opportunities. If my work looks relevant to your team, I'd be glad
            to connect.
          </p>

          <a
            className="button button-primary contact-button"
            href={`mailto:${email}?subject=Software%20Development%20Opportunity`}
          >
            Say hello <ArrowUpRight size={17} />
          </a>

          <div className="contact-bottom">
            <a href={`mailto:${email}`}>
              <Mail size={15} /> {email}
            </a>

            <div className="social-links">
              <a
                href="https://linkedin.com/in/vamsisinguru"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>

              <a
                href="https://github.com/vamsisinguru"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer page-wrap">
        <a className="brand" href="#home">VK<span>.</span></a>
        <span>Designed & built with care.</span>
        <span>© {new Date().getFullYear()} Vamsi Krishna</span>
      </footer>
    </main>
  );
}