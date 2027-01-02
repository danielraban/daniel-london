import { ActionLink } from "./components/action-link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col justify-center py-12">
      <p className="meta mb-5">Error 404</p>
      <h1 className="page-title">Page not found</h1>
      <p className="mt-6 text-zinc-400">There is nothing at this address.</p>
      <div className="mt-10">
        <ActionLink href="/">Home</ActionLink>
      </div>
    </div>
  );
}
