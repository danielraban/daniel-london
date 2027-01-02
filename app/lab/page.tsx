import type { Metadata } from "next";
import {
  ContinueSlots,
  PowerGrid,
  RepoCartridges,
} from "../components/github-lab";
import { ActionLink } from "../components/action-link";
import { getGitHubSnapshot } from "@/lib/github";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Lab",
  description: `Live GitHub repositories and recent commits from ${profile.name}.`,
};

export default async function LabPage() {
  const { gridStatus, cartridges, slots, grid } = await getGitHubSnapshot();

  return (
    <div className="space-y-12 pt-12">
      <div className="space-y-6">
        <h1 className="page-title">Lab</h1>
        <p className="max-w-2xl text-zinc-400">
          Public repositories, a year of commits, and the latest commit on each
          of four projects. Client work stays on the work page.
        </p>
      </div>
      <RepoCartridges cartridges={cartridges} />
      <PowerGrid grid={grid} status={gridStatus} />
      <ContinueSlots slots={slots} />
      <ActionLink href={profile.github}>GitHub</ActionLink>
    </div>
  );
}
