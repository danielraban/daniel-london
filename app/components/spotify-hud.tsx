import Link from "next/link";
import {
  formatMs,
  type NowPlaying,
  type SpotifyArtist,
  type SpotifyAuthStatus,
  type SpotifyTimeRange,
  type SpotifyTrack,
} from "@/lib/spotify";
import { ActionLink } from "./action-link";
import { AlbumArt, Equalizer } from "./album-art";
import type { Playlist } from "@/lib/content/music";

function ProgressBar({
  progressMs,
  durationMs,
}: {
  progressMs: number;
  durationMs: number;
}) {
  const pct =
    durationMs > 0 ? Math.min(100, (progressMs / durationMs) * 100) : 0;

  return (
    <div className="mt-5">
      <div className="h-1 overflow-hidden rounded-full bg-zinc-800">
        <div className="h-full bg-star" style={{ width: `${pct}%` }} />
      </div>
      <p className="meta mt-2 flex justify-between">
        <span>{formatMs(progressMs)}</span>
        <span>{formatMs(durationMs)}</span>
      </p>
    </div>
  );
}

export function NowPlayingCard({
  track,
  status,
}: {
  track: NowPlaying | null;
  status: SpotifyAuthStatus;
}) {
  const authFailed = status !== "ok";

  return (
    <section className="card">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="meta">
          {authFailed
            ? "Spotify unavailable"
            : track
              ? track.isPlaying
                ? "Now playing"
                : "Paused"
              : "Not playing"}
        </h2>
        <Equalizer playing={Boolean(track?.isPlaying)} />
      </div>
      {authFailed ? (
        <p className="text-sm text-zinc-400">
          Spotify login expired. Once a new refresh token is on Vercel, this
          will play again.
        </p>
      ) : track ? (
        <>
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4"
          >
            <AlbumArt src={track.albumImage} alt={`${track.album} cover`} />
            <div className="min-w-0">
              <p className="truncate font-medium text-zinc-100 group-hover:underline">
                {track.name}
              </p>
              <p className="truncate text-sm text-zinc-300">{track.artists}</p>
              <p className="truncate text-sm text-zinc-400">{track.album}</p>
            </div>
          </a>
          <ProgressBar
            progressMs={track.progressMs}
            durationMs={track.durationMs}
          />
        </>
      ) : (
        <p className="text-sm text-zinc-400">
          Nothing on right now. Check back when the stereo is on.
        </p>
      )}
    </section>
  );
}

export function RecentlyPlayedList({
  tracks,
  status,
}: {
  tracks: SpotifyTrack[];
  status: SpotifyAuthStatus;
}) {
  return (
    <section>
      <h2 className="section-title mb-8">Recently played</h2>
      <div className="card">
        {status !== "ok" ? (
          <p className="text-sm text-zinc-400">
            Spotify unavailable. It needs a new login.
          </p>
        ) : tracks.length === 0 ? (
          <p className="text-sm text-zinc-400">No recent tracks to display.</p>
        ) : (
          <TrackList tracks={tracks} />
        )}
      </div>
    </section>
  );
}

function TrackList({ tracks }: { tracks: SpotifyTrack[] }) {
  return (
    <ol className="space-y-3">
      {tracks.map((track, index) => (
        <li key={`${track.id}-${track.playedAt ?? index}`}>
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3"
          >
            <span className="w-6 shrink-0 text-xs text-zinc-400 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <AlbumArt
              src={track.albumImage}
              alt={`${track.album} cover`}
              size="sm"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium group-hover:underline">
                {track.name}
              </p>
              <p className="truncate text-sm text-zinc-400">{track.artists}</p>
            </div>
          </a>
        </li>
      ))}
    </ol>
  );
}

const RANGE_TABS: { id: SpotifyTimeRange; label: string }[] = [
  { id: "short_term", label: "This month" },
  { id: "medium_term", label: "This season" },
  { id: "long_term", label: "All time" },
];

export function HighScores({
  artists,
  tracks,
  status,
  timeRange,
}: {
  artists: SpotifyArtist[];
  tracks: SpotifyTrack[];
  status: SpotifyAuthStatus;
  timeRange: SpotifyTimeRange;
}) {
  const empty = artists.length === 0 && tracks.length === 0;

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h2 className="section-title">Top listens</h2>
        <nav aria-label="Time range" className="flex flex-wrap gap-2">
          {RANGE_TABS.map((tab) => {
            const active = tab.id === timeRange;
            return (
              <Link
                key={tab.id}
                href={`/music?range=${tab.id}`}
                scroll={false}
                className={`rounded border px-3 py-2 text-[11px] leading-none tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "border-zinc-100 bg-zinc-100 text-zinc-950"
                    : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
      {status !== "ok" ? (
        <div className="card">
          <p className="text-sm text-zinc-400">
            Spotify unavailable. It needs a new login.
          </p>
        </div>
      ) : empty ? (
        <div className="card">
          <p className="text-sm text-zinc-400">
            Top listens unavailable. Spotify needs a login with top-listen
            access.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card">
            <h3 className="meta mb-5">Top artists</h3>
            {artists.length === 0 ? (
              <p className="text-sm text-zinc-400">No artists in this range.</p>
            ) : (
              <ol className="grid grid-cols-2 gap-4">
                {artists.map((artist, index) => (
                  <li key={artist.id} className="min-w-0">
                    <a
                      href={artist.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <AlbumArt
                        src={artist.image}
                        alt={`${artist.name} photo`}
                      />
                      <p className="mt-2 text-xs text-zinc-400 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="truncate text-sm font-medium group-hover:underline">
                        {artist.name}
                      </p>
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="card">
            <h3 className="meta mb-5">Top tracks</h3>
            {tracks.length === 0 ? (
              <p className="text-sm text-zinc-400">No tracks in this range.</p>
            ) : (
              <TrackList tracks={tracks} />
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function PlaylistDeck({ playlists }: { playlists: Playlist[] }) {
  return (
    <section>
      <h2 className="section-title mb-8">Playlists</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {playlists.map((playlist) => (
          <article key={playlist.url} className="card">
            <h3 className="card-title">{playlist.name}</h3>
            <p className="mt-2 mb-4 text-sm text-zinc-400">{playlist.tagline}</p>
            <ActionLink href={playlist.url}>Listen</ActionLink>
          </article>
        ))}
      </div>
    </section>
  );
}
