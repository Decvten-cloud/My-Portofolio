"use client";

import Link from "next/link";
import { useState } from "react";
import { experience, featuredProjects, profile, skills } from "@/data/portfolio";

export default function Home() {
  const skillsList = (Object.values(skills) as string[][]).flat() as string[];
  const [activeSkillFilter, setActiveSkillFilter] = useState<string>("All");

  const skillsFilters = [
    { label: "All", key: "all" },
    { label: "Languages", key: "languages" },
    { label: "Frontend", key: "frontend" },
    { label: "Backend", key: "backend" },
    { label: "Databases", key: "database" },
    { label: "Tools", key: "tools" },
  ];

  const allSkills = Object.values(skills).flat() as string[];
  const categorySkillMap: Record<string, string[]> = {
    all: allSkills,
    languages: ["PHP", "Python", "Java", "JavaScript", "C++", "HTML", "CSS"],
    frontend: skills.frontend,
    backend: skills.backend,
    database: skills.database,
    tools: skills.tools,
  };

  const visibleSkills = categorySkillMap[activeSkillFilter === "All" ? "all" : activeSkillFilter] ?? allSkills;

  return (
    <div className="portfolio-home">
      <main className="hero-screen">
        <section className="hero-layout">
          <section className="hero-copy">
            <div className="system-status">SYSTEM.KERNEL :: v2.5.0 ONLINE</div>
            <h1 className="hero-title">
              Hello, I&apos;m
              <span className="hero-gradient"> Faiq Octavian</span>
            </h1>
            <p className="hero-subtitle">
              <span className="hero-kicker">Engineering Beyond Boundaries.</span>
              <br />
              Specializing in distributed systems, real-time architecture,
              <br />
              and high-performance applications.
            </p>

            <div className="cta-row">
              <a href="#projects" className="btn btn-primary">
                <span className="btn-arrow">&gt;</span>
                <span>Initialize OS</span>
                <span className="btn-chip">&gt;</span>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <span className="icon-github">☷</span>
                <span>Check out</span>
                <span className="btn-label">GitHub</span>
              </a>
            </div>

            <div className="stack-row">
              <span>LOADED_MODULES:</span>
              <span>FLUTTER</span>
              <span>NEXT.JS</span>
              <span>NODE.JS</span>
              <span>LARAVEL</span>
              <span>JAVA</span>
              <span>PYTHON</span>
            </div>
          </section>

          <aside className="terminal-panel">
            <div className="terminal-header">
              <div className="traffic-lights">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>
              <div className="terminal-title">portfolio.tsx</div>
            </div>

            <div className="code-window">
              <pre className="code-pre">
                <code className="code-code">
                  <span className="code-line comment-line"><span className="line-number">1</span> <span>// Welcome to my workspace</span></span>
                  <span className="code-line"><span className="line-number">2</span> <span className="import-keyword">import</span> <span className="brace">{'{ Developer }'}</span> <span className="operator">from</span> <span className="string">'./universe'</span>;</span>
                  <span className="code-line empty-line"><span className="line-number">3</span></span>
                  <span className="code-line"><span className="line-number">4</span> <span className="keyword">const</span> <span className="function-name">Portfolio</span> <span className="operator">=</span> <span className="arrow">()</span> <span className="operator">=&gt;</span> <span className="brace">&#123;</span></span>
                  <span className="code-line"><span className="line-number">5</span> <span className="indent">return</span> <span className="brace">(</span></span>
                  <span className="code-line"><span className="line-number">6</span> <span className="indent">&lt;Developer</span></span>
                  <span className="code-line"><span className="line-number">7</span> <span className="indent">name=</span><span className="string">"Faiq Octavian"</span></span>
                  <span className="code-line"><span className="line-number">8</span> <span className="indent">role=</span><span className="string">"Backend Developer"</span></span>
                  <span className="code-line"><span className="line-number">9</span> <span className="indent">passion=</span><span className="string">"solving complex problems"</span></span>
                  <span className="code-line"><span className="line-number">10</span> <span className="indent">/&gt;</span></span>
                  <span className="code-line"><span className="line-number">11</span> <span className="brace">)</span>;</span>
                  <span className="code-line"><span className="line-number">12</span> <span className="brace">&#125;;</span></span>
                  <span className="code-line cursor-line"><span className="cursor">▌</span></span>
                </code>
              </pre>
            </div>

            <div className="terminal-actions">
              <a href="#profile" className="btn btn-primary btn-small">Run Profile</a>
              <a href="#projects" className="btn btn-secondary btn-small">View Projects</a>
            </div>
          </aside>
        </section>

        <section id="projects" className="portfolio-sections">
          <div className="section-head">
            <div>
              <p className="section-eyebrow">Featured projects</p>
              <h2 className="section-title">Selected work that reflects how I solve problems.</h2>
            </div>
          </div>
          <div className="project-grid">
            {featuredProjects.map((project) => (
              <article key={project.title} className="project-card">
                {project.image ? (
                  <div className="project-image">
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                    />
                  </div>
                ) : (
                  <div className="project-image" />
                )}

                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item} className="tag">{item}</span>
                  ))}
                </div>
                <p className="impact">{project.impact}</p>
                <div className="project-actions">
                  <Link href={`/projects/${project.slug}`} className="case-link">
                    Read case study
                  </Link>
                  <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-secondary btn-small">
                    View repo
                  </a>
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-small">
                      Live demo
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="portfolio-sections experience-layout">
          <div className="experience-card">
            <p className="section-eyebrow">Experience</p>
            <h2 className="section-title">A track record of building with focus and discipline.</h2>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <div key={item.role} className="experience-item">
                <div className="experience-top">
                  <div>
                    <h3>{item.role}</h3>
                    <p>{item.company}</p>
                  </div>
                  <p>{item.period}</p>
                </div>
                <p className="experience-details">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="portfolio-sections about-section">
          <div className="max-w-5xl">
            <h2 className="about-title">About Me</h2>
            <p className="about-copy">
              I&#39;m a motivated and detail-oriented individual currently expanding my expertise in backend development. I have hands-on experience with Python, Laravel, Flutter, and RESTful APIs, and have developed a Point of Sale (POS) system with order tracking. Passionate about software development and continuous learning, I enjoy solving problems and improving my technical skills. I am eager to contribute creativity, strong problem-solving abilities, and a collaborative mindset while growing as a software engineer and delivering meaningful, high-quality solutions.
            </p>
          </div>

          <div className="about-grid">
            <div>
              <h3 className="mini-title">Language</h3>
              <div className="language-list">
                <div className="language-row">
                  <span>Indonesia</span>
                  <span>Native</span>
                </div>
                <div className="language-row">
                  <span>English</span>
                  <span>Fluent</span>
                </div>
                <div className="language-row">
                  <span>Sundanese</span>
                  <span>Native</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="mini-title">Skills</h3>
              </div>
              <div className="skill-list">
                {[
                  { src: '/logo/vscode.png', alt: 'VS Code' },
                  { src: '/logo/mysql_PNG23.png', alt: 'MySQL' },
                  { src: '/logo/dart-300x168.png', alt: 'Dart' },
                  { src: '/logo/javascript-736400_1280.png', alt: 'JS' },
                  { src: '/logo/Python-1200x1200.webp', alt: 'Python' },
                  { src: '/logo/Laravel-Logo.png', alt: 'Laravel' },
                  { src: '/logo/flutter.png', alt: 'Flutter' },
                  { src: '/logo/HTML5.webp', alt: 'HTML' },
                  { src: '/logo/git.jpg', alt: 'Git' },
                  { src: '/logo/flask.png', alt: 'Flask' },
                ].map((skill) => (
                  <span key={skill.alt} className="skill-logo">
                    <img src={skill.src} alt={skill.alt} className="w-8 h-8 object-contain" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>


        <section id="skills" className="portfolio-sections skills-section">
          <div className="skills-heading">
            <h2 className="skills-title">Technical Skills - <span>CORE EXPERTISE!</span></h2>
          </div>

          <div className="skills-filter">
            {skillsFilters.map((filter) => (
              <button
                key={filter.key}
                className={`skill-filter ${activeSkillFilter === filter.label ? "is-active" : ""}`}
                onClick={() => setActiveSkillFilter(filter.label)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {visibleSkills.map((skill) => (
              <article key={skill} className="skill-tile">
                <span className="skill-icon">
                  {skill === "C++" ? "C++" :
                    skill === "Python" ? "Py" :
                    skill === "Java" ? "☕" :
                    skill === "JavaScript" ? "JS" :
                    skill === "HTML" ? "&lt;/&gt;" :
                    skill === "CSS" ? "CSS" :
                    skill === "React.js" ? "⚛" :
                    skill === "Next.js" ? "N" :
                    skill === "Express.js" ? "ex" :
                    skill === "Django" ? "dj" :
                    skill === "Tailwind CSS" ? "≈" :
                    skill === "MongoDB" ? "mongo" :
                    skill === "MySQL" ? "SQL" :
                    skill === "PostgreSQL" ? "PG" :
                    skill === "Git" ? "Git" :
                    skill === "GitHub" ? "GitHub" :
                    skill === "Postman" ? "Postman" :
                    skill === "Vercel" ? "V" :
                    skill}
                </span>
                <span className="skill-name">{skill}</span>
              </article>
            ))}
          </div>
        </section>


        <section id="contact" className="portfolio-sections contact-section">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Let’s build something useful together.</h2>
          <p className="contact-copy">
            Whether you need a polished product experience, a thoughtful frontend system, or a reliable engineering partner, I’d be glad to connect.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="mail-link">
              📧{profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="tiny-link">
              GitHub
            </a>
            <a className="tiny-link">
              📞085797617926
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}