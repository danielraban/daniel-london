import Image from "next/image";
import type { Project } from "@/lib/content/projects";
import { ArrowIcon } from "./arrow-icon";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card group block"
    >
      <div className="relative mb-4 aspect-video overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          fill
          sizes="(min-width: 768px) 500px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <h3 className="card-title">{project.name}</h3>
        <ArrowIcon />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className="meta">{project.role}</p>
        <span
          className={`chip ${project.status === "LIVE" ? "chip-live" : ""}`}
        >
          {project.status}
        </span>
      </div>
      <p className="mt-3 text-sm text-zinc-200">{project.tagline}</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        {project.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </a>
  );
}
