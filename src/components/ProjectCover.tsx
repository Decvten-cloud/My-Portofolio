import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/portfolio";

type ProjectCoverProps = {
  project: Project;
  /** Shown width, so the browser downloads the right size. */
  sizes: string;
};

/** The picture on a project card: one screenshot, or three phones side by side. */
export default function ProjectCover({ project, sizes }: ProjectCoverProps) {
  const { images, zoom = 1, focus = 50 } = project.cover;

  if (images.length > 1) {
    return (
      <div className="project-cover is-phones">
        {images.map((image, index) => (
          <Image
            key={image}
            src={image}
            alt={index === 1 ? `${project.title} screenshots` : ""}
            width={369}
            height={800}
            sizes="130px"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="project-cover" style={{ "--zoom": zoom, "--focus": `${focus}%` } as CSSProperties}>
      <Image src={images[0]} alt={`${project.title} screenshot`} fill sizes={sizes} />
    </div>
  );
}
