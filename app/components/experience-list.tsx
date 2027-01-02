import { roles } from "@/lib/content/experience";

export function ExperienceList({ openAll = false }: { openAll?: boolean }) {
  return (
    <div className="space-y-4">
      {roles.map((role) => (
        <details
          key={`${role.company}-${role.start}`}
          open={openAll || role.current}
          className="card group/role p-0"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-5 [&::-webkit-details-marker]:hidden">
            <div>
              <h3 className="card-title">
                {role.title} - {role.company}
              </h3>
              <p className="meta mt-1">
                {role.start} – {role.end} · {role.location}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {role.current ? <span className="chip chip-live">Now</span> : null}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 text-zinc-400 transition-transform group-open/role:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </summary>
          <ul className="list-disc space-y-2 pr-5 pb-5 pl-10 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
            {role.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
