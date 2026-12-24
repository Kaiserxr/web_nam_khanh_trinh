import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@radix-ui/react-icons";
import { PageShell, PageHeader } from "@/components/PageShell";
import SourceLink from "@/components/SourceLink";
import { focusRing } from "@/components/SocialLinks";
import { portfolio, smallProjects, type PortfolioProject } from "@/data/portfolio";

/** The evidence for a project: a small results table or a tagged sentence. */
const Evidence: React.FC<{ project: PortfolioProject }> = ({ project }) => {
  const { results, example } = project;
  if (!results && !example) return null;

  return (
    <div className="mt-8 max-w-[40rem] space-y-8">
      {results && (
        <div>
          <table className="w-full border-y border-light-grey text-left">
            <caption className="pb-3 text-left text-sm font-medium text-off-black">
              {results.caption}
            </caption>
            <tbody className="divide-y divide-light-grey">
              {results.rows.map((row) => (
                <tr
                  key={row.label}
                  className={row.best ? "font-semibold text-off-black" : "text-dark-grey"}
                >
                  <th scope="row" className="py-3 pr-6 [font-weight:inherit] leading-snug">
                    {row.label}
                  </th>
                  <td className="whitespace-nowrap py-3 text-right tabular-nums">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {results.note && (
            <p className="mt-3 text-sm leading-snug text-cool-grey">{results.note}</p>
          )}
        </div>
      )}

      {example && (
        <figure>
          <figcaption className="text-sm font-medium text-off-black">
            {example.caption}
          </figcaption>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-4 border-y border-light-grey py-5">
            {example.words.map((word) => (
              <span key={word.text} className="inline-flex flex-col gap-1">
                <span
                  className={`text-lg ${
                    word.highlight
                      ? "font-semibold text-off-black underline decoration-highlight-orange decoration-2 underline-offset-4"
                      : "text-dark-grey"
                  }`}
                >
                  {word.text}
                </span>{" "}
                <span className="text-xs font-medium text-cool-grey">{word.tag}</span>{" "}
              </span>
            ))}
          </p>
        </figure>
      )}
    </div>
  );
};

const PortfolioPage: React.FC = () => (
  <PageShell>
    <PageHeader
      title="Portfolio"
      lede="What I built, how well it works, and what went wrong. The code for each project is on GitHub."
    />

    {portfolio.length > 0 ? (
      <ol className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {portfolio.map((project) => (
          <li
            key={project.id}
            id={project.id}
            className="grid scroll-mt-20 gap-x-12 gap-y-4 border-b border-light-grey py-14 last:border-b-0 last:pb-0 lg:grid-cols-[15rem_minmax(0,1fr)]"
          >
            <div className="text-sm">
              <p className="font-medium tabular-nums text-off-black">{project.date}</p>
              <p className="mt-1 max-w-[34ch] leading-snug text-dark-grey">
                {project.context}
              </p>
            </div>

            <article className="min-w-0">
              <h2 className="text-balance text-2xl font-bold tracking-tight text-off-black sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-off-black/90">
                {project.summary}
              </p>

              {project.images && (
                <figure className="mt-8">
                  <div className="grid gap-x-4 gap-y-6 sm:grid-cols-2">
                    {project.images.items.map((image) => (
                      <div key={image.src}>
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={1280}
                          height={720}
                          sizes="(min-width: 1152px) 400px, (min-width: 640px) 46vw, 100vw"
                          className="h-auto w-full rounded-lg bg-off-white"
                        />
                        <p className="mt-2 text-sm font-medium text-off-black">{image.label}</p>
                      </div>
                    ))}
                  </div>
                  {project.images.note && (
                    <figcaption className="mt-2 max-w-[62ch] text-sm leading-snug text-cool-grey">
                      {project.images.note}
                    </figcaption>
                  )}
                </figure>
              )}

              <Evidence project={project} />

              <ul className="mt-8 max-w-[62ch] space-y-3 text-dark-grey">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="mt-[0.75em] h-px w-3 shrink-0 bg-cool-grey/60"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-cool-grey">{project.tools.join(" · ")}</p>
              <p className="mt-3 flex flex-wrap gap-x-7">
                {project.links.map((link) => (
                  <SourceLink key={link.href} {...link} />
                ))}
              </p>
            </article>
          </li>
        ))}
      </ol>
    ) : (
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8">
        <p className="max-w-[60ch] text-lg leading-relaxed text-dark-grey">
          No projects here yet. My research, publication and competition work is on
          the home page.
        </p>
        <Link
          href="/#selected-work"
          className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-off-black ${focusRing}`}
        >
          Selected work
          <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    )}

    {smallProjects.length > 0 && (
      <section
        id="smaller-projects"
        aria-labelledby="smaller-projects-title"
        className="mx-auto mt-14 max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-x-12 gap-y-8 border-t border-light-grey pt-14 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <h2
            id="smaller-projects-title"
            className="text-balance text-2xl font-bold tracking-tight text-off-black sm:text-3xl"
          >
            Smaller projects
          </h2>
          <ul className="divide-y divide-light-grey/60">
            {smallProjects.map((project) => (
              <li
                key={project.title}
                className="grid gap-x-10 py-6 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_9rem]"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-off-black">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-dark-grey">
                    {project.summary}
                  </p>
                  <p className="mt-2 text-sm text-cool-grey">
                    {project.tools.join(" · ")}
                  </p>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-7 sm:mt-0 sm:flex-col sm:items-start">
                  <p className="text-sm tabular-nums text-dark-grey sm:leading-7">{project.date}</p>
                  {project.links.map((link) => (
                    <SourceLink key={link.href} {...link} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    )}
  </PageShell>
);

export default PortfolioPage;
