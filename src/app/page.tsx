"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { experience, featuredProjects, profile, skills } from "@/data/portfolio";

export default function Home() {
  const skillsList = (Object.values(skills) as string[][]).flat() as string[];
  const [activeSkillFilter, setActiveSkillFilter] = useState<string>("All");

  useEffect(() => {
    const revealSections = document.querySelectorAll(".reveal-section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    revealSections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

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

  const contactJsonMarkup = `
<span class="contact-json-line"><span class="json-key">"status"</span>: <span class="json-string">"open_to_work"</span>,</span>
<span class="contact-json-line"><span class="json-key">"email"</span>: <a href="mailto:faiqoctavian@gmail.com" class="json-link">"faiqoctavian@gmail.com"</a>,</span>
<span class="contact-json-line"><span class="json-key">"socials"</span>: {</span>
<span class="contact-json-line">  <span class="json-key">"github"</span>: <a href="https://github.com/Decvten-cloud" target="_blank" rel="noreferrer" class="json-link">"@Decvten_cloud"</a>,</span>
<span class="contact-json-line">  <span class="json-key">"linkedin"</span>: <a href="https://www.linkedin.com/in/faiqoctavian" target="_blank" rel="noreferrer" class="json-link">"@faiqoctavian"</a>,</span>
<span class="contact-json-line">  <span class="json-key">"instagram"</span>: <a href="https://instagram.com/faiqoctavian" target="_blank" rel="noreferrer" class="json-link">"@faiqoctavian"</a></span>
<span class="contact-json-line">},</span>
<span class="contact-json-line"><span class="json-key">"location"</span>: <a href="https://www.google.com/maps/search/?api=1&query=Yogyakarta+Indonesia" target="_blank" rel="noreferrer" class="json-link">"Yogyakarta, Indonesia"</a></span>
<span class="contact-json-line">}</span>
<span class="contact-json-line"><span class="json-comment">// Waiting for connection ...</span></span>`;

  return (
    <div className="portfolio-home">
      <main className="hero-screen">
        <section className="hero-layout">
          <section className="hero-copy">
            <div className="system-status">SYSTEM.KERNEL :: v0.1.2 ONLINE</div>
            <h1 className="hero-title">
              Hello, I&apos;m
              <span className="hero-gradient"> Faiq Octavian</span>
            </h1>
            <p className="hero-subtitle">
              <span className="hero-kicker">I Build Software That Solves Real Problems.</span>
              <br />
              Backend Developer focused on APIs and business applications,
              <br />
              with experience building business applications and mobile clients.
            </p>

            <div className="cta-row">
              <a href="#contact" className="btn btn-primary">
                <span className="btn-arrow">&gt;</span>
                <span>Contact Me</span>
                <span className="btn-chip">&gt;</span>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <span className="icon-github">☷</span>
                <span>Check out</span>
                <span className="btn-label">GitHub</span>
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <span>View</span>
                <span className="btn-label">CV</span>
              </a>
            </div>

            <div className="stack-row">
              <span>LOADED_MODULES:</span>
              <span>PHP</span>
              <span>LARAVEL</span>
              <span>REST API</span>
              <span>MySQL</span>
              <span>FLUTTER</span>
              <span>DART</span>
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
                  <span className="code-line"><span className="line-number">10</span> <span className="brace">)</span>;</span>
                  <span className="code-line"><span className="line-number">11</span> <span className="brace">&#125;;</span></span>
                  <span className="code-line cursor-line"><span className="cursor">▌</span></span>
                </code>
              </pre>
            </div>

            <div className="terminal-actions">
              <a href="#about" className="btn btn-primary btn-small">Run Profile</a>
              <a href="#projects" className="btn btn-secondary btn-small">View Projects</a>
            </div>
          </aside>
        </section>

        <section className="profile-about-layout">
          <div id="profile" className="profile-panel">
            <div className="profile-card">
              <div className="profile-image-container">
                <img src={profile.image} alt={profile.name} className="profile-image" />
                <div className="profile-status-indicator"></div>
              </div>
              <div className="profile-details">
                <div className="profile-row">
                  <span className="profile-label">OPERATOR</span>
                  <span className="profile-value">{profile.name}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">ROLE</span>
                  <span className="profile-value">{profile.role}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">EMAIL</span>
                  <span className="profile-value">{profile.email}</span>
                </div>
                <div className="profile-row">
                  <span className="profile-label">STATUS</span>
                  <span className="profile-value status-active">OPEN</span>
                </div>
              </div>
            </div>
          </div>

          <div id="about" className="portfolio-sections about-section reveal-section">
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
          </div>
        </section>


        <section id="projects" className="portfolio-sections reveal-section">
          <div className="section-head">
            <div>
              <p className="section-eyebrow">Featured projects</p>
              <h2 className="section-title">My work that showcases my abilities to solve problems.</h2>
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
                <p className="project-summary">{project.summary}</p>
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
          <div className="experience-header">
            <p className="section-eyebrow">Experience</p>
            <h2 className="section-title">A track record of building with focus and discipline.</h2>
          </div>

          <div className="experience-timeline">
            {experience.map((item, index) => (
              <div
                key={item.role}
                className={`experience-item ${index % 2 === 0 ? "is-left" : "is-right"}`}
              >
                <div className="experience-card">
                  <div className="experience-time">{item.period}</div>
                  <h3>{item.role}</h3>
                  <p className="experience-company">{item.company}</p>
                  <p className="experience-details">{item.details}</p>
                </div>
                <div className="experience-marker" aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>



        <section id="contact" className="portfolio-sections contact-showcase reveal-section">
          <div className="contact-terminal-bar">
            <span className="contact-terminal-icon">✉</span>
            <span className="contact-terminal-title">Contact me</span>
          </div>

          <div className="contact-terminal-grid">
            <div className="contact-code-panel">
              <div className="window-controls">
                <span className="dot-red" />
                <span className="dot-yellow" />
                <span className="dot-green" />
              </div>

              <pre
                className="contact-json"
                dangerouslySetInnerHTML={{ __html: contactJsonMarkup }}
              />
            </div>

            <div className="contact-form-panel">
              <div className="contact-form-header">TS sendMessage.ts</div>

              <div className="contact-form-shell">
                <div className="contact-form-row contact-form-inline">
                  <span className="contact-mail-icon">✉</span>
                  <span className="contact-mail-text">mail.compose</span>
                  <span className="contact-channel">secure channel</span>
                </div>

                <div className="contact-form-row contact-meta-row">
                  <span>to: <span className="contact-accent">faiqoctavian@gmail.com</span></span>
                  <span>response: within 24h</span>
                </div>

                <div className="contact-form-fields">
                  <div className="contact-form-grid">
                    <label className="form-field">
                      <span>NAME</span>
                      <input type="text" placeholder="Faiq Octavian" />
                    </label>
                    <label className="form-field">
                      <span>EMAIL</span>
                      <input type="email" placeholder="faiqoctavian@gmail.com" />
                    </label>
                  </div>

                  <label className="form-field">
                    <span>SUBJECT</span>
                    <input type="text" placeholder="Project inquiry / Collaboration" />
                  </label>

                  <label className="form-field textarea-field">
                    <span>MESSAGE</span>
                    <textarea placeholder="Tell me about your project, timeline, and goals..." />
                  </label>
                </div>

                <div className="contact-form-row contact-legal-row">
                  // Protected by spam filters and rate limits
                </div>

                <button type="button" className="send-message-btn">
                  <span className="send-arrow">▶</span>
                  <span>SEND MESSAGE</span>
                </button>
              </div>
            </div>
          </div>

          <div className="contact-footer-signature">
            <span className="signature-tag">&lt;/&gt;</span>
            <span>Faiq Octavian</span>
            <span className="signature-divider">|</span>
            <span className="signature-role">Software Engineer</span>
          </div>

          <div className="contact-footer-meta">
            Built with &lt;3 using Next.js, TypeScript & Tailwind
          </div>

          <div className="contact-copyright">
            © 2026 Faiq Octavian. All rights reserved.
          </div>
        </section>
      </main>
    </div>
  );
}