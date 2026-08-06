import Link from "next/link";
import { experience, featuredProjects, profile, skills } from "@/data/portfolio";

export default function Home() {
  const skillsList = (Object.values(skills) as string[][]).flat() as string[];
  return (
    <div className="min-h-screen bg-[#2b2315] text-[#f1e6c8]">
      <header className="sticky top-0 z-50 border-b border-[#A38D44]/15 bg-[#2b2315]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#home" className="text-sm font-semibold tracking-[0.3em] text-[#C6A874] uppercase">
            /portfolio
          </a>
          <div className="hidden items-center gap-6 text-sm text-[#BFAD8F] md:flex">
            <a href="#about" className="transition hover:text-[#F1E6C8]">
              About
            </a>
            <a href="#skills" className="transition hover:text-[#F1E6C8]">
              Skills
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
            <div className="rounded-4xl border border-[#A38D44]/30 bg-[#2f2716]/95 p-6 shadow-2xl shadow-[#A38D44]/10">
              <img
                src={profile.image}
                alt={`${profile.name} profile`}
                width={320}
                height={320}
                className="rounded-full border-4 border-[#BFAD8F]/50 object-cover"
              />
            </div>

            <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
              <a
                href="#projects"
                className="rounded-full bg-[#A38D44] px-5 py-3 text-sm font-semibold text-[#2b2315] transition hover:bg-[#BFAD8F]"
              >
                View projects
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#BFAD8F]/40 bg-[#2b2315] px-5 py-3 text-sm font-semibold text-[#C6A874] transition hover:bg-[#A38D44]/10"
              >
                GitHub
              </a>
              <a
                href={profile.resume}
                className="rounded-full border border-[#BFAD8F]/40 bg-[#2b2315] px-5 py-3 text-sm font-semibold text-[#C6A874] transition hover:bg-[#A38D44]/10"
              >
                Resume
              </a>
            </div>
          </div>

          <div className="space-y-0 lg:pl-6 flex justify-center lg:justify-end">
            <div className="rounded-3xl border border-[#A38D44]/20 bg-[#332b1d]/95 p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-400" />
                <span className="h-3 w-3 rounded-full bg-[#C6A874]" />
                <span className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="ml-3 text-sm text-[#BFAD8F]">portfolio.ts</span>
              </div>
              <pre className="overflow-x-auto rounded-2xl border border-[#A38D44]/10 bg-[#1c1004] p-5 text-sm leading-7 text-[#E6D9B4] fade-in-up">
                <code>
{`const profile = {
  name: "${profile.name}",
  role: "${profile.role}",
  stack: ["Laravel", "Flutter", "Python"],
  focus: ["Backend Engineering", "Design systems", "Developer experience"],
  currently: "Building polished interfaces and practical tooling"
};

class Builder {
  constructor(profile) {
    this.profile = profile;

}`}
                  <span className="blink-cursor">|</span>
                </code>
              </pre>
            </div>
          </div>
        </section>

        <section id="about" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-[#A38D44]/20 bg-[#3a2f1f]/95 p-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#BFAD8F]">About</p>
            <h2 className="mt-3 text-2xl font-semibold text-[#F1E6C8]">A thoughtful engineer with a product mindset.</h2>
          </div>
          <div className="rounded-3xl border border-[#A38D44]/20 bg-gradient-to-br from-[#2f2716] to-[#3d341e] p-8 text-[#D8C89D]">
            <p className="text-lg leading-8">
              I care about the details that make software feel effortless: architecture that scales, interfaces that are intuitive, and decisions that balance speed with durability. My work usually sits at the intersection of frontend craft, pragmatic backend thinking, and clear communication.
            </p>
          </div>
        </section>

        <section id="skills" className="rounded-3xl border border-[#A38D44]/20 bg-[#3a2f1f]/90 p-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#BFAD8F]">Skills</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#F1E6C8]">Tools and approaches that show up in my work.</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skillsList.map((skill) => (
              <div key={skill} className="rounded-2xl border border-[#A38D44]/20 bg-[#332b1d]/95 p-4 text-[#E6D9B4]">
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#BFAD8F]">Featured projects</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#F1E6C8]">Selected work that reflects how I solve problems.</h2>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.title} className="group rounded-3xl border border-[#A38D44]/20 bg-[#332b1d]/95 p-6 transition hover:-translate-y-1 hover:border-[#BFAD8F]/40">
                <div className="mb-6 h-32 rounded-2xl bg-gradient-to-br from-[#A38D44]/20 via-[#3d341e] to-[#2f2716]" />
                <h3 className="text-xl font-semibold text-[#F1E6C8]">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#D8C89D]">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-[#C6A874]/20 bg-[#A38D44]/10 px-2.5 py-1 text-xs text-[#C6A874]">
                      {item}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-[#D8C89D]">{project.impact}</p>
                <Link href={`/projects/${project.slug}`} className="mt-6 inline-flex text-sm font-semibold text-[#C6A874] transition hover:text-[#F1E6C8]">
                  Read case study →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-3xl border border-[#A38D44]/20 bg-[#3a2f1f]/95 p-8">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#BFAD8F]">Experience</p>
            <h2 className="mt-3 text-2xl font-semibold text-[#F1E6C8]">A track record of building with focus and discipline.</h2>
          </div>
          <div className="space-y-4">
            {experience.map((item) => (
              <div key={item.role} className="rounded-3xl border border-[#A38D44]/20 bg-[#322b1d]/95 p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#F1E6C8]">{item.role}</h3>
                    <p className="text-sm text-[#C6A874]">{item.company}</p>
                  </div>
                  <p className="text-sm text-[#BFAD8F]">{item.period}</p>
                </div>
                <p className="mt-4 text-sm leading-7 text-[#D8C89D]">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="rounded-3xl border border-[#A38D44]/20 bg-[#3a2f1f]/95 p-8">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#C6A874]">Contact</p>
          <h2 className="mt-3 text-2xl font-semibold text-[#F1E6C8]">Let’s build something useful together.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[#D8C89D]">
            Whether you need a polished product experience, a thoughtful frontend system, or a reliable engineering partner, I’d be glad to connect.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-full bg-[#A38D44] px-5 py-3 text-sm font-semibold text-[#2b2315] transition hover:bg-[#BFAD8F]">
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-[#C6A874]/30 bg-[#2b2315] px-5 py-3 text-sm font-semibold text-[#F1E6C8] transition hover:bg-[#A38D44]/10">
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
