"use client";

import { ActionLink } from "./components/action-link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 flex-col justify-center py-12">
      <p className="meta mb-5">Error</p>
      <h1 className="page-title">Something went wrong</h1>
      <p className="mt-6 text-zinc-400">This page failed to load.</p>
      <div className="mt-10 flex flex-wrap gap-6">
        <button
          type="button"
          className="action-link cursor-pointer"
          onClick={reset}
        >
          Retry
        </button>
        <ActionLink href="/">Home</ActionLink>
      </div>
    </div>
  );
}
