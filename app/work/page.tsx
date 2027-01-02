import type { Metadata } from "next";
import { DownloadCv } from "../components/download-cv";
import { ExperienceList } from "../components/experience-list";
import { education } from "@/lib/content/experience";
import { skillGroups } from "@/lib/content/skills";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Work",
  description: `Experience and CV for ${profile.name}, ${profile.headline}.`,
};

export default function WorkPage() {
  return (
    <div className="space-y-16 pt-12">
      <div className="space-y-8">
        <h1 className="page-title">Work</h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
          {profile.summary}
        </p>
        <div className="flex flex-wrap gap-6">
          <DownloadCv />
        </div>
      </div>

      <section>
        <h2 className="section-title mb-8">Skills</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card">
              <h3 className="card-title mb-4">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-8">Experience</h2>
        <ExperienceList openAll />
      </section>

      <section>
        <h2 className="section-title mb-8">Education</h2>
        <div className="card">
          <h3 className="card-title">{education.school}</h3>
          <p className="meta mt-1">
            {education.start} – {education.end} · {education.location}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {education.detail}
          </p>
        </div>
      </section>
    </div>
  );
}
