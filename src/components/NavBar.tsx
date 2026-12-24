"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { HamburgerMenuIcon, Cross1Icon, DownloadIcon } from "@radix-ui/react-icons";
import { site } from "@/data/site";
import { navLinks } from "@/data/nav";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight-orange";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const resume = site.documents[0];

  // Close the mobile menu whenever the route changes.
  useEffect(() => setIsOpen(false), [pathname]);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      aria-label="Main"
      className={`fixed left-0 top-0 z-50 w-full border-b border-light-grey/70 ${
        isOpen
          ? "bg-page"
          : "bg-page/90 backdrop-blur supports-[backdrop-filter]:bg-page/75"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`-my-1 flex min-h-11 items-center gap-2.5 rounded-md ${focusRing}`}
          aria-label={`${site.name}, home`}
        >
          <Image
            src={site.logo}
            alt=""
            width={36}
            height={36}
            className="rounded-[25%]"
          />
          <span className="text-xl font-bold text-off-black">
            {site.shortName}
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative -my-1 inline-flex min-h-11 items-center rounded-sm text-sm font-medium transition-colors ${focusRing} ${
                    active
                      ? "text-off-black after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-highlight-orange"
                      : "text-dark-grey hover:text-off-black"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-md text-off-black md:hidden ${focusRing}`}
        >
          {isOpen ? (
            <Cross1Icon className="h-5 w-5" aria-hidden="true" />
          ) : (
            <HamburgerMenuIcon className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isOpen && (
        <ul
          id="mobile-menu"
          className="border-t border-light-grey px-4 pb-4 pt-2 md:hidden"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-md px-2 py-3 text-base font-medium ${focusRing} ${
                    active ? "text-off-black" : "text-dark-grey"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-highlight-orange"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            );
          })}
          {resume && (
            <li className="mt-2 border-t border-light-grey pt-3">
              <a
                href={resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2 rounded-md px-2 py-3 text-base font-semibold text-off-black ${focusRing}`}
              >
                <DownloadIcon className="h-4 w-4" aria-hidden="true" />
                {site.hero.resumeLabel}
              </a>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
