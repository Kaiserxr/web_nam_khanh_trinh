import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { site } from "@/data/site";
import SocialLinks, { focusRing } from "@/components/SocialLinks";

const About: React.FC = () => {
  return (
    <section
      aria-labelledby="about"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <header className="self-start">
          <h2
            id="about"
            className="text-3xl font-bold tracking-tight text-off-black sm:text-4xl"
          >
            About
          </h2>
          <Link
            href="/about"
            className={`group mt-2 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-dark-grey transition-colors hover:text-off-black ${focusRing}`}
          >
            My story
            <ArrowRightIcon
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </header>

        <div>
          <p className="max-w-[62ch] text-lg leading-relaxed text-off-black">
            {site.aboutMe}
          </p>
          <SocialLinks className="mt-3" emailAsAddress />
        </div>
      </div>
    </section>
  );
};

export default About;
