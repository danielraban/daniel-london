"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { NowPlayingSnapshot } from "@/lib/spotify";
import { AlbumArt, Equalizer } from "./album-art";

export function StereoHud() {
  const [payload, setPayload] = useState<NowPlayingSnapshot | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/spotify/now-playing", {
          signal: controller.signal,
          cache: "no-store",
        });
        const data = (await response.json()) as NowPlayingSnapshot;
        if (!cancelled) {
          setPayload(data);
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        if (!cancelled) {
          setPayload({ status: "error", nowPlaying: null });
        }
      }
    }

    void load();
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void load();
      }
    }, 20_000);

    return () => {
      cancelled = true;
      controller.abort();
      window.clearInterval(id);
    };
  }, []);

  const status = payload?.status ?? "ok";
  const track = payload?.nowPlaying ?? null;
  const authFailed = payload !== null && status !== "ok";
  const label = authFailed
    ? "Spotify unavailable"
    : track
      ? track.isPlaying
        ? "Now playing"
        : "Paused"
      : "Not playing";
  const detail = track ? `${track.name} — ${track.artists}` : "";
  const aria = track
    ? `${label}: ${track.name} by ${track.artists}. Open music.`
    : `${label}. Open music.`;

  return (
    <Link
      href="/music"
      aria-label={aria}
      className="meta flex min-w-0 items-center gap-2 transition-colors hover:text-white"
    >
      {track ? (
        <AlbumArt
          src={track.albumImage}
          alt={`${track.album} cover`}
          size="hud"
        />
      ) : null}
      <span
        className={`shrink-0 ${
          track?.isPlaying ? "text-star" : "text-zinc-200"
        }`}
      >
        {label}
      </span>
      <Equalizer playing={Boolean(track?.isPlaying)} />
      {detail ? (
        <span className="min-w-0 truncate">{detail}</span>
      ) : null}
    </Link>
  );
}
