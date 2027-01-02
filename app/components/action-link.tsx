import type { ReactNode } from "react";
import Link from "next/link";
import { profile } from "@/lib/content/profile";
import { ArrowIcon } from "./arrow-icon";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  download?: boolean;
  external?: boolean;
};

export function ActionLink({
  href,
  children,
  download,
  external,
}: ActionLinkProps) {
  const className = "action-link group";
  const content = (
    <>
      {children}
      <ArrowIcon />
    </>
  );

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith("mailto:") ? undefined : "_blank"}
        rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      >
        {content}
      </a>
    );
  }

  if (download) {
    return (
      <a href={href} className={className} download={profile.cvFilename}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
