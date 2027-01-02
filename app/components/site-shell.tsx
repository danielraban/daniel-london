import type { ReactNode } from "react";
import Link from "next/link";
import { profile } from "@/lib/content/profile";
import { Nav } from "./nav";
import { Starfield } from "./starfield";
import { StereoHud } from "./stereo-hud";
import { MatchHud } from "./match-hud";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Starfield />
      <div className="grid-backdrop" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-svh max-w-6xl flex-col px-6 md:px-12">
        <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <Link
            href="/"
            className="text-xs font-semibold tracking-[0.22em] text-zinc-100 uppercase"
          >
            {profile.handle}
          </Link>
          <Nav />
        </header>
        <main className="flex flex-1 flex-col pb-20">{children}</main>
        <footer className="space-y-3 border-t border-zinc-800/90 py-8">
          <StereoHud />
          <MatchHud />
          <div className="meta flex flex-wrap items-center justify-between gap-3">
            <span>
              {new Date().getFullYear()} · {profile.location}
            </span>
            <Link href="/uses" className="transition-colors hover:text-white">
              Uses
            </Link>
          </div>
        </footer>
      </div>
    </>
  );
}
