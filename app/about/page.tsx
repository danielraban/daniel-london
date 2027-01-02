import type { Metadata } from "next";
import { ActionLink } from "../components/action-link";
import { DownloadCv } from "../components/download-cv";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: profile.summary,
};

export default function AboutPage() {
  return (
    <div className="space-y-8 pt-12">
      <h1 className="page-title">About</h1>
      <div className="space-y-4">
        {profile.about.map((section) => (
          <section key={section.title} className="card">
            <h2 className="card-title">{section.title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 md:text-base">
              {section.body}
            </p>
          </section>
        ))}
      </div>
      <div className="flex flex-wrap gap-6">
        <ActionLink href="/work">View work</ActionLink>
        <ActionLink href="/projects">Projects</ActionLink>
        <ActionLink href="/uses">Uses</ActionLink>
        <DownloadCv />
      </div>
    </div>
  );
}
