import Link from "next/link";
import { experience, featuredProjects, profile, skills } from "@/data/portfolio";

export default function Home() {
  const skillsList = (Object.values(skills) as string[][]).flat() as string[];
  return (
    <div className="min-h-screen bg-[#252525] text-white">
      <header className="sticky top-0 z-50 border-b border-[#0A6B80]/40 bg-[#252525]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="text-sm font-semibold tracking-[0.3em] text-white uppercase">
            /portfolio
          </a>
          <div className="hidden items-center gap-6 text-sm text-white md:flex">
            <a href="#about" className="transition hover:text-[#F1E6C8]">
              About
            </a>
            <a href="#projects" className="transition hover:text-[#F1E6C8]">
              Projects
            </a>
            <a href="#experience" className="transition hover:text-[#F1E6C8]">
              Experience
            </a>
            <a href="#contact" className="transition hover:text-[#F1E6C8]">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main id="home" className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-16 lg:px-8 lg:py-24">
        <section className="grid items-center gap-10 lg:grid-cols-[0.4fr_0.6fr]">
          <div className="flex flex-col items-center lg:items-start">
            <div className="rounded-4xl border border-[#0A6B80]/40 bg-[#252525]/95 p-6 shadow-2xl shadow-[#0A6B80]/10">
              <img
                src={profile.image}
                alt={`${profile.name} profile`}
                width={320}
                height={320}
                className="profile-image rounded-full border-4 border-white/50 object-cover w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="#projects"
                className="rounded-full bg-[#0A6B80] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A6B80]/90"
              >
                View projects
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#0A6B80]/20 bg-[#252525] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A6B80]/10"
              >
                GitHub
              </a>
              <a
                href={profile.resume}
                className="rounded-full border border-[#0A6B80]/20 bg-[#252525] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A6B80]/10"
              >
                Resume
              </a>
            </div>
          </div>

          <div className="space-y-0 lg:pl-6 flex justify-center lg:justify-end">
            <div className="rounded-3xl border border-[#0A6B80]/40 bg-[#252525] p-6 shadow-2xl shadow-[#0A6B80]/10">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-[#0A6B80]" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 text-sm text-white">portfolio.ts</span>
              </div>
              <pre className="code-panel overflow-x-auto rounded-2xl border border-[#0A6B80]/20 bg-[#0A6B80]/10 p-4 sm:p-5 text-sm leading-7 text-white fade-in-up w-full max-w-full">
                <code>
{`export const profile = {
  name: "${profile.name}",
  role: "${profile.role}",
  stack: ["Laravel", "Flutter", "Python"],
  focus: ["Backend Engineering", "Design systems", "Developer experience"],
  currently: "Building polished interfaces and practical tooling"
};

export class Builder {
  constructor(profile) {
    this.profile = profile;
  }

  build() {
    return {
      profile: this.profile,
      status: "ready"
    };
  }
}`}
                  <span className="blink-cursor">|</span>
                </code>
              </pre>
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-white">Featured projects</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Selected work that reflects how I solve problems.</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.title} className="group rounded-3xl border border-[#0A6B80]/20 bg-[#252525]/95 p-6 transition hover:-translate-y-1 hover:border-[#0A6B80]/40">
                <div className="mb-6 h-32 rounded-2xl bg-gradient-to-br from-[#0A6B80]/20 via-[#252525] to-[#252525]" />
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-[#0A6B80]/20 bg-[#252525]/10 px-2.5 py-1 text-xs text-white">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-white">{project.impact}</p>
                <Link href={`/projects/${project.slug}`} className="mt-6 inline-flex text-sm font-semibold text-white transition hover:text-white">
                  Read case study →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-[#0A6B80]/20 bg-[#252525]/95 p-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-white">Experience</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">A track record of building with focus and discipline.</h2>
          </div>
          <div className="space-y-4">
            {experience.map((item) => (
              <div key={item.role} className="rounded-3xl border border-[#0A6B80]/20 bg-[#252525]/95 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#F1E6C8]">{item.role}</h3>
                    <p className="text-sm text-white">{item.company}</p>
                  </div>
                  <p className="text-sm text-white">{item.period}</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-white">{item.details}</p>
              </div>
            ))}
          </div>
        </section>


        <section id="about" className="rounded-3xl border border-[#0A6B80]/20 bg-[#252525]/95 p-10 shadow-2xl shadow-[#0A6B80]/10">
          <div className="max-w-5xl">
            <h2 className="text-4xl font-black uppercase tracking-[0.24em] text-white">About Me</h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#E4E6E8]">
              I&#39;m a motivated and detail-oriented individual currently expanding my expertise in backend development. I have hands-on experience with Python, Laravel, Flutter, and RESTful APIs, and have developed a Point of Sale (POS) system with order tracking. Passionate about software development and continuous learning, I enjoy solving problems and improving my technical skills. I am eager to contribute creativity, strong problem-solving abilities, and a collaborative mindset while growing as a software developer and delivering meaningful, high-quality solutions.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.45fr_0.55fr]">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#94E5A3]">Language</h3>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between rounded-2xl border border-[#0A6B80]/15 bg-[#111e1f]/80 px-5 py-4 text-white shadow-sm shadow-[#0A6B80]/5">
                  <span className="font-semibold">Indonesia</span>
                  <span className="text-sm text-[#D8C89D]">Native</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[#0A6B80]/15 bg-[#111e1f]/80 px-5 py-4 text-white shadow-sm shadow-[#0A6B80]/5">
                  <span className="font-semibold">English</span>
                  <span className="text-sm text-[#D8C89D]">Fluent</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[#0A6B80]/15 bg-[#111e1f]/80 px-5 py-4 text-white shadow-sm shadow-[#0A6B80]/5">
                  <span className="font-semibold">Sundanese</span>
                  <span className="text-sm text-[#D8C89D]">Native</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#94E5A3]">Skills</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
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
                  <span key={skill.alt} className="inline-flex items-center justify-center rounded-3xl border border-[#0A6B80]/20 bg-[#1b3738] px-3 py-2 shadow-sm shadow-[#0A6B80]/10">
                    <img src={skill.src} alt={skill.alt} className="w-8 h-8 object-contain" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>


        <section id="contact" className="rounded-3xl border border-[#0A6B80]/20 bg-[#252525]/95 p-8">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-white">Contact</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Let’s build something useful together.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[#D8C89D]">
            Whether you need a polished product experience, a thoughtful frontend system, or a reliable engineering partner, I’d be glad to connect.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-full bg-[#0A6B80] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A6B80]/90">
              📧{profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-[#0A6B80]/30 bg-[#252525] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A6B80]/10">
              GitHub
            </a>
            <a className="rounded-full border border-[#0A6B80]/30 bg-[#252525] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A6B80]/10">
              📞085797617926
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}