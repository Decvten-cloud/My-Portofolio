import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import ContactForm from "@/components/ContactForm";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import HeroScene from "@/components/HeroScene";
import PhoneFold from "@/components/PhoneFold";
import PixelGlyph from "@/components/PixelGlyph";
import PixelName from "@/components/PixelName";
import PlayerCard from "@/components/PlayerCard";
import ProjectCover from "@/components/ProjectCover";
import ProjectDeck from "@/components/ProjectDeck";
import RevealOnScroll from "@/components/RevealOnScroll";
import RoleTyper from "@/components/RoleTyper";
import SiteNav from "@/components/SiteNav";
import SkillIcon from "@/components/SkillIcon";
import SkillsExplorer from "@/components/SkillsExplorer";
import { featuredProjects, heroRoles, languages, profile } from "@/data/portfolio";

/** Position in a staggered animation; read by the CSS as --i. */
const order = (index: number) => ({ "--i": index }) as CSSProperties;

const socials = [
  { key: "github", label: "@Decvten_cloud", href: profile.github },
  { key: "linkedin", label: "@faiqoctavian", href: profile.linkedin },
  { key: "instagram", label: "@faiqoctavian", href: profile.instagram },
];

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.location)}`;

function WindowBar({ title }: { title: string }) {
  return (
    <div className="window-bar">
      <span className="window-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{title}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteNav />
      <RevealOnScroll />

      <main>
        <div id="home" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-pixels" aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => (
              <i key={index} style={order(index)} />
            ))}
          </div>

          <div className="container hero-copy">
            <h1 className="hero-title">
              Hello, I&apos;m <span className="sr-only">{profile.name}</span>
              <PixelName name={profile.name} />
            </h1>
            <RoleTyper roles={heroRoles} summary="Backend, Mobile & Game Developer" />
            <div className="btn-row">
              <a href="#contact" className="btn btn-primary">
                Contact me
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn">
                View CV
              </a>
            </div>
          </div>

          <HeroScene />
        </div>

        <section id="about" className="container section about-layout">
          <PlayerCard />
          <div className="panel profile-card" data-reveal>
            <Image
              src={profile.image}
              alt={profile.name}
              width={400}
              height={400}
              sizes="220px"
              className="profile-image"
            />
            <dl className="profile-details">
              <div>
                <dt>Operator</dt>
                <dd>{profile.name}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{profile.role}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{profile.email}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd className="status-open">Open to work</dd>
              </div>
            </dl>
          </div>

          <div data-reveal style={order(1)}>
            <h2 className="section-title">About me</h2>
            <p className="about-lead">I build software that solves real problems.</p>
            <PhoneFold className="about-fold" more="Read more" less="Show less">
              <p className="about-copy">
                I&apos;m a motivated and detail-oriented individual currently expanding my expertise in backend
                development. I have hands-on experience with Python, Laravel, Flutter, and RESTful APIs, and have
                developed a Point of Sale (POS) system with order tracking. Passionate about software development and
                continuous learning, I enjoy solving problems and improving my technical skills. I am eager to contribute
                creativity, strong problem-solving abilities, and a collaborative mindset while growing as a software
                engineer and delivering meaningful, high-quality solutions.
              </p>
            </PhoneFold>

            <h3 className="mini-title languages-title">Languages</h3>
            <ul className="language-list">
              {languages.map((language) => (
                <li key={language.name}>
                  <span>{language.name}</span>
                  <span className="text-cyan">{language.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="container section">
          <div data-reveal>
            <h2 className="section-title">Skills</h2>
            <SkillsExplorer />
          </div>
        </section>

        <section id="projects" className="container section">
          <div data-reveal>
            <h2 className="section-title">Featured projects</h2>
            <p className="section-lead">My work that showcases my abilities to solve problems.</p>
          </div>

          <ProjectDeck titles={featuredProjects.map((project) => project.title)}>
            {featuredProjects.map((project, index) => (
              <div
                key={project.slug}
                className={index === 0 ? "is-wide" : undefined}
                data-reveal={index === 0 ? "left" : ""}
                style={order(index % 3)}
              >
                <article className="panel project-card">
                  <ProjectCover project={project} sizes="(max-width: 720px) 85vw, 700px" />
                  <div className="project-body">
                    <h3>
                      {/* The link covers the whole card */}
                      <Link href={`/projects/${project.slug}`} className="project-link">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="project-summary">{project.summary}</p>
                    <div className="tag-row">
                      {project.stack.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="project-footer">
                      <span className="project-more" aria-hidden="true">
                        Read case study &gt;
                      </span>
                      {project.repo ? (
                        <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} code on GitHub`}>
                          Code
                        </a>
                      ) : (
                        <span>Client work</span>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </ProjectDeck>
        </section>

        <section id="experience" className="container section">
          <div data-reveal>
            <h2 className="section-title">Experience</h2>
            <p className="section-lead">A track record of building with focus and discipline.</p>
          </div>

          <ExperienceTimeline />
        </section>

        <section id="contact" className="container section">
          <div data-reveal>
            <h2 className="section-title">Contact me</h2>
          </div>

          <div className="contact-grid">
            {/* Phones get big buttons in place of the code window. */}
            <div className="contact-buttons" data-reveal>
              <a href={`mailto:${profile.email}`} className="contact-button is-main">
                <PixelGlyph name="contact" />
                Email me
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="contact-button">
                <SkillIcon skill="GitHub" />
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-button">
                <PixelGlyph name="linkedin" />
                LinkedIn
              </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" className="contact-button">
                <PixelGlyph name="instagram" />
                Instagram
              </a>
            </div>

            <div className="panel window contact-window" data-reveal>
              <WindowBar title="contact.json" />
              <pre className="code contact-json">
                {"{\n  "}
                <span className="tok-name">&quot;status&quot;</span>:{" "}
                <span className="tok-string">&quot;open_to_work&quot;</span>
                {",\n  "}
                <span className="tok-name">&quot;email&quot;</span>:{" "}
                <a href={`mailto:${profile.email}`}>&quot;{profile.email}&quot;</a>
                {",\n  "}
                <span className="tok-name">&quot;socials&quot;</span>
                {": {\n"}
                {socials.map((social, index) => (
                  <span key={social.key}>
                    {"    "}
                    <span className="tok-name">&quot;{social.key}&quot;</span>:{" "}
                    <a href={social.href} target="_blank" rel="noreferrer">
                      &quot;{social.label}&quot;
                    </a>
                    {index < socials.length - 1 ? ",\n" : "\n"}
                  </span>
                ))}
                {"  },\n  "}
                <span className="tok-name">&quot;location&quot;</span>:{" "}
                <a href={mapUrl} target="_blank" rel="noreferrer">
                  &quot;{profile.location}&quot;
                </a>
                {"\n}\n"}
                <span className="tok-comment">{"// Waiting for connection "}</span>
                <span className="blink">_</span>
              </pre>
            </div>

            <div data-reveal style={order(1)}>
              <PhoneFold className="form-fold" more="Write a message here" less="Close the form">
                <div className="panel window">
                  <WindowBar title="sendMessage.ts" />
                  <ContactForm />
                </div>
              </PhoneFold>
            </div>
          </div>
        </section>
      </main>

      <footer className="container site-footer">
        <p className="footer-name">{profile.name}</p>
        <p>Built with &lt;3 using Next.js, TypeScript &amp; Tailwind</p>
        <p>© 2026 {profile.name}. All rights reserved.</p>
        <p className="tok-comment">{"// while (alive) { code++ }"}</p>
      </footer>
    </>
  );
}
