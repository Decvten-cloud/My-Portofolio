import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/data/portfolio";
import ProjectGalleryCarousel from "@/components/ProjectGalleryCarousel";
import { use } from "react";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const project = featuredProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const galleryImages = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];

  return (
    <main className="min-h-screen bg-[#262627] text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-16 lg:px-8 lg:py-24">
        <Link href="/" className="text-sm text-sky-300 transition hover:text-sky-200">
          ← Back to portfolio
        </Link>

        <section className="rounded-3xl border border-white/10 bg-[#262627] p-8 shadow-2xl shadow-sky-950/20">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Case study</p>
          <h1 className="mt-3 text-4xl font-semibold text-white">{project.title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{project.description}</p>
        </section>

        <ProjectGalleryCarousel
          title={project.title}
          slug={project.slug}
          images={galleryImages}
          variant={project.slug === "pos-toko-app" ? "mobile" : "default"}
        />

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-[#262627] p-8">
            <h2 className="text-xl font-semibold text-white">Problem</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">{project.problem}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#262627] p-8">
            <h2 className="text-xl font-semibold text-white">Solution</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">{project.solution}</p>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#262627] p-8">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span key={item} className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-sm text-sky-300">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-white">Challenges</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Lessons learned</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{project.lesson}</p>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap gap-3">
          <a href={project.repo} target="_blank" rel="noreferrer" className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">
            View repository
          </a>
          <a href={project.live} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
            Open live demo
          </a>
        </section>
      </div>
    </main>
  );
}
