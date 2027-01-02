import type { Metadata } from "next";
import { uses } from "@/lib/content/uses";
import { profile } from "@/lib/content/profile";

export const metadata: Metadata = {
  title: "Uses",
  description: `Tools, stack, and practices ${profile.name} works with.`,
};

export default function UsesPage() {
  return (
    <div className="space-y-8 pt-12">
      <h1 className="page-title">Uses</h1>
      <p className="max-w-2xl text-zinc-400">
        Tools for shipping client work and my own products. The AI tools are
        part of the job, not a sticker on the laptop.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {uses.map((group) => (
          <section key={group.title} className="card">
            <h2 className="card-title mb-4">{group.title}</h2>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
