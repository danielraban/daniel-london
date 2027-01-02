import Link from "next/link";
import { ActionLink } from "./components/action-link";
import { ArrowIcon } from "./components/arrow-icon";
import { DownloadCv } from "./components/download-cv";
import { ExperienceList } from "./components/experience-list";
import { ProjectCard } from "./components/project-card";
import { profile } from "@/lib/content/profile";
import { projects } from "@/lib/content/projects";

const more = [
  { label: "Lab", href: "/lab", hint: "Repositories and contributions" },
  { label: "Music", href: "/music", hint: "Now playing" },
] as const;

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="flex min-h-[calc(100svh-6rem)] flex-col justify-center py-12">
        <p className="meta mb-5">{profile.headline}</p>
        <h1 className="hero-title">{profile.name}</h1>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
          {profile.summary}
        </p>
        <p className="mt-4 text-sm text-zinc-300">{profile.tagline}</p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <ActionLink href={profile.github}>GitHub</ActionLink>
          <ActionLink href={profile.linkedin}>LinkedIn</ActionLink>
          <ActionLink href={`mailto:${profile.email}`}>Email</ActionLink>
          <DownloadCv />
        </div>
      </section>

      <section
        aria-label="Career stats"
        className="grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {profile.stats.map((stat) => (
          <div key={stat.label} className="card">
            <p className="text-3xl font-semibold md:text-4xl">{stat.value}</p>
            <p className="meta mt-2">{stat.label}</p>
          </div>
        ))}
      </section>

      <section>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">Experience</h2>
          <ActionLink href="/work">CV, roles, skills</ActionLink>
        </div>
        <ExperienceList />
      </section>

      <section>
        <h2 className="section-title mb-8">Projects</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.url} project={project} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-8">More</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {more.map((item) => (
            <Link key={item.href} href={item.href} className="card group block">
              <div className="flex items-center justify-between gap-3">
                <h3 className="card-title">{item.label}</h3>
                <ArrowIcon />
              </div>
              <p className="mt-2 text-sm text-zinc-400">{item.hint}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
