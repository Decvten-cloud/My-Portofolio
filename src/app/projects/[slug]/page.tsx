import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import ProjectCover from "@/components/ProjectCover";
import ProjectGalleryCarousel from "@/components/ProjectGalleryCarousel";
import RevealOnScroll from "@/components/RevealOnScroll";
import SiteNav from "@/components/SiteNav";
import { featuredProjects, profile } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

/** Position in a staggered animation; read by the CSS as --i. */
const order = (index: number) => ({ "--i": index }) as CSSProperties;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} | ${profile.name}`, description: project.summary } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((item) => item.slug === slug);
  const project = featuredProjects[index];

  if (!project) {
    notFound();
  }

  const story = [
    { title: "Problem", text: project.problem },
    { title: "Solution", text: project.solution },
    { title: "Challenge", text: project.challenge },
    { title: "What I learned", text: project.lesson },
  ];

  const count = featuredProjects.length;
  const neighbours = [
    { label: "< Previous", project: featuredProjects[(index + count - 1) % count] },
    { label: "Next >", project: featuredProjects[(index + 1) % count] },
  ];

  return (
    <>
      <SiteNav />
      <RevealOnScroll key={slug} />

      <main className="case-study">
        <div className="case-hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-pixels" aria-hidden="true">
            {Array.from({ length: 8 }, (_, pixel) => (
              <i key={pixel} style={order(pixel)} />
            ))}
          </div>

          <header className="container case-header">
            <Link href="/#projects" className="back-link">
              &lt; Back to projects
            </Link>
            <h1 className="case-title">
              <span className="sr-only">{project.title}</span>
              {/* Letters drop in one by one; words stay whole when the line wraps. */}
              <span aria-hidden="true">
                {project.title.split(" ").map((word, wordIndex, words) => {
                  const before = words.slice(0, wordIndex).join(" ").length;
                  return (
                    <span key={wordIndex} className="case-word">
                      {[...word].map((letter, letterIndex) => (
                        <i key={letterIndex} style={order(before + letterIndex)}>
                          {letter}
                        </i>
                      ))}
                    </span>
                  );
                })}
              </span>
            </h1>
            <p className="case-description">{project.description}</p>
            <div className="case-actions">
              <div className="tag-row">
                {project.stack.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-small btn-primary">
                  View code
                </a>
              ) : (
                <span className="case-private">Private client work</span>
              )}
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-small">
                  Open live demo
                </a>
              ) : null}
            </div>
          </header>
        </div>

        <div className="container">
          <ProjectGalleryCarousel
            key={slug}
            title={project.title}
            screens={project.gallery}
            ratio={project.screenRatio}
          />
        </div>

        <section className="container">
          <h2 className="case-heading" data-reveal>
            How it came together
          </h2>
          <ol className="story">
            {story.map((step, stepIndex) => (
              <li key={step.title} className="story-step" data-reveal="step" style={order(stepIndex)}>
                <span className="story-marker" aria-hidden="true">
                  {stepIndex + 1}
                </span>
                <div className="panel story-card">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="story-result" data-reveal>
            <h3>Result</h3>
            <p>{project.impact}</p>
          </div>
        </section>

        <nav className="container case-nav" aria-label="More projects">
          {neighbours.map((neighbour) => (
            <Link key={neighbour.label} href={`/projects/${neighbour.project.slug}`} className="panel case-nav-link">
              <ProjectCover project={neighbour.project} sizes="260px" />
              <span>
                <small>{neighbour.label}</small>
                {neighbour.project.title}
              </span>
            </Link>
          ))}
        </nav>
      </main>
    </>
  );
}
