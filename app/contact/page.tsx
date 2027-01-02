import type { Metadata } from "next";
import { ActionLink } from "../components/action-link";
import { DownloadCv } from "../components/download-cv";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} in ${profile.location}.`,
};

export default function ContactPage() {
  return (
    <div className="space-y-8 pt-12">
      <h1 className="page-title">Contact</h1>
      <section className="card">
        <p className="text-sm leading-relaxed text-zinc-400 md:text-base">
          Based in {profile.location}. Best reach is email. Phone stays on the CV.
        </p>
        <p className="mt-4 break-all text-zinc-100 md:text-xl">
          {profile.email}
        </p>
      </section>
      <div className="flex flex-wrap gap-6">
        <ActionLink href={`mailto:${profile.email}`}>Email</ActionLink>
        <ActionLink href={profile.linkedin}>LinkedIn</ActionLink>
        <ActionLink href={profile.github}>GitHub</ActionLink>
        <DownloadCv />
      </div>
    </div>
  );
}
