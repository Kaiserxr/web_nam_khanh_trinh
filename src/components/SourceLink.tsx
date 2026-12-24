import React from "react";
import Link from "next/link";
import { ArrowRightIcon, ExternalLinkIcon } from "@radix-ui/react-icons";

const linkClass =
  "-my-1 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-off-black underline decoration-cool-grey/50 underline-offset-4 transition-colors hover:decoration-highlight-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight-orange";

/**
 * Quiet link to the evidence behind a claim (a paper, a repo, a results page).
 * Links that start with "/" stay on this site; others open in a new tab.
 */
const SourceLink: React.FC<{ href: string; label: string; className?: string }> = ({
  href,
  label,
  className = "",
}) =>
  href.startsWith("/") ? (
    <Link href={href} className={`${linkClass} ${className}`}>
      {label}
      <ArrowRightIcon className="h-3.5 w-3.5 text-dark-grey" aria-hidden="true" />
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClass} ${className}`}
    >
      {label}
      <ExternalLinkIcon className="h-3.5 w-3.5 text-dark-grey" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );

export default SourceLink;
