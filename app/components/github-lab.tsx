import { ActionLink } from "./action-link";
import type {
  ContributionGrid,
  GitHubAuthStatus,
  RepoCartridge,
  SaveSlot,
} from "@/lib/github";
import { formatRelative } from "@/lib/github";

export function RepoCartridges({ cartridges }: { cartridges: RepoCartridge[] }) {
  return (
    <section>
      <h2 className="section-title mb-8">Repositories</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {cartridges.map((repo) => (
          <article key={repo.fullName} className="card flex flex-col">
            <div className="flex items-start justify-between gap-3">
              <h3 className="card-title">{repo.title}</h3>
              <span
                className={`chip shrink-0 ${
                  repo.status === "LIVE" ? "chip-live" : ""
                }`}
              >
                {repo.status}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
              {repo.description}
            </p>
            <p className="meta mt-4">
              {[
                repo.language,
                repo.stars !== null
                  ? `${repo.stars} ${repo.stars === 1 ? "star" : "stars"}`
                  : null,
              ]
                .filter(Boolean)
                .join(" · ") || "TypeScript"}
            </p>
            <div className="mt-4">
              <ActionLink href={repo.url}>Visit</ActionLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PowerGrid({
  grid,
  status,
}: {
  grid: ContributionGrid | null;
  status: GitHubAuthStatus;
}) {
  return (
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
        <h2 className="section-title">Contributions</h2>
        {grid ? (
          <p className="meta">{grid.total} contributions this year</p>
        ) : null}
      </div>
      <div className="card">
        {status !== "ok" || !grid ? (
          <p className="text-sm text-zinc-400">
            Contributions unavailable. Add a GitHub token to show them.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <div className="power-grid" aria-hidden="true">
              {grid.weeks.map((week, weekIndex) => (
                <div
                  key={week.days[0]?.date ?? weekIndex}
                  className="power-week"
                >
                  {week.days.map((day) => (
                    <span
                      key={day.date}
                      className={`power-cell power-cell-${day.level}`}
                      title={`${day.date}: ${day.count}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ContinueSlots({ slots }: { slots: SaveSlot[] }) {
  return (
    <section>
      <h2 className="section-title mb-8">Recent commits</h2>
      <ol className="card divide-y divide-zinc-800/90 py-0">
        {slots.map((slot) => {
          const loaded = Boolean(slot.message && slot.at);
          const inner = (
            <>
              <div className="meta flex flex-wrap items-baseline justify-between gap-2">
                <p>{String(slot.slot).padStart(2, "0")}</p>
                <p>
                  {loaded && slot.at ? formatRelative(slot.at) : "Unavailable"}
                </p>
              </div>
              <h3 className="card-title mt-2">{slot.title}</h3>
              {loaded ? (
                <p className="mt-1 text-sm leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-100">
                  {slot.message}
                </p>
              ) : null}
            </>
          );

          return (
            <li key={slot.fullName} className="py-5">
              {loaded ? (
                <a
                  href={slot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  {inner}
                </a>
              ) : (
                inner
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
