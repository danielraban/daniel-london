import type { Metadata } from "next";
import { ProjectCard } from "../components/project-card";
import { projects } from "@/lib/content/projects";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: `Personal products by ${profile.name}: Oku, Blood Against Blackout and Quantum Vault.`,
};

export default function ProjectsPage() {
  return (
    <div className="space-y-8 pt-12">
      <h1 className="page-title">Projects</h1>
      <p className="max-w-2xl text-zinc-400">
        Side projects I ship myself. Client work lives on the work page.
      </p>
      <h2 className="sr-only">All projects</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.url} project={project} />
        ))}
      </div>
    </div>
  );
}
