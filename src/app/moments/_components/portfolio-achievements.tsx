import React from "react";
import Image from "next/image";
import { Band } from "@/components/PageShell";
import SourceLink from "@/components/SourceLink";

type Achievement = {
  id: string;
  title: string;
  date: string;
  description: string;
  // Optional picture. A "photo" is shown large beside the text;
  // a "logo" is shown as a small mark next to the title.
  // Photos also need their pixel width and height.
  image?:
    | { src: string; alt: string; kind: "logo" }
    | { src: string; alt: string; kind: "photo"; width: number; height: number };
  // Optional proof, e.g. a certificate in /public/certificates
  link?: { href: string; label: string };
};

// Add your moments here, newest first. Put photos in /public/moments.
// "image" is optional; leave it out for a text-only moment.
const achievements: Achievement[] = [
  {
    id: "7",
    title: "Research Assistant at ERA Lab",
    date: "October 2026",
    description:
      "Joined ERA Lab at the University of South Florida as an Undergraduate Research Assistant, researching 3D sonar-based object detection from underwater point clouds, sparse voxel attention, and multi-modal fusion architectures.",
    image: { src: "/logos/era-lab.png", alt: "ERA Lab logo", kind: "logo" },
  },
  {
    id: "6",
    title: "Technical Lead at SCP",
    date: "October 2026",
    description:
      "Became the Technical Lead of the Society of Competitive Programmers (SCP) at the University of South Florida.",
    image: {
      src: "/moments/SCP.jpg",
      alt: "Society of Competitive Programmers logo",
      kind: "logo",
    },
  },
  {
    id: "5",
    title: "Starting at the University of South Florida",
    date: "Fall 2026",
    description:
      "Began my B.S. in Computer Science at the University of South Florida in Tampa, Florida.",
    image: {
      src: "/moments/USF.png",
      alt: "University of South Florida logo",
      kind: "logo",
    },
  },
  {
    id: "inova-2025",
    title: "Gold Medal at INOVA 2025, Zagreb",
    date: "September 2025",
    description:
      "Won a Gold Medal at INOVA 2025 (49th International Invention Show) for ECO SMART RAIL TRANSIT, an AI-based railway safety monitoring system.",
    image: {
      src: "/moments/inova-2025.jpg",
      alt: "Gold medal from INOVA Zagreb 2025 on a red and white checked ribbon",
      kind: "photo",
      width: 720, height: 960,
    },
    link: { href: "/certificates/inova-2025-certificate.jpg", label: "View certificate" },
  },
  {
    id: "3",
    title: "First research publication",
    date: "September 2025",
    description:
      "Published research in IJSRM comparing five machine-learning algorithms for predicting hotel booking cancellations; Random Forest reached 91.0% accuracy.",
  },
  {
    id: "volunteering-2025",
    title: "Volunteering in Hanoi and Lào Cai",
    date: "August 2025",
    description:
      "Helped organize lunches and folk games for eight families at SOS Children's Village Hanoi, and joined the Green Summer 2025 volunteer campaign in Chế Tạo, Lào Cai.",
    image: {
      src: "/moments/sos-village-2025.jpg",
      alt: "Khanh receiving a certificate of appreciation",
      kind: "photo",
      width: 463, height: 491,
    },
  },
  {
    id: "wico-2025",
    title: "Gold Medal at WICO 2025, Seoul",
    date: "July 2025",
    description:
      "Our team of four won a Gold Medal at the World Invention Creativity Olympic for a robotic arm that helps people with limited hand function. It responds to foot gestures on camera and spoken commands such as \"grasp\" and \"release\".",
    image: {
      src: "/moments/wico-2025.jpg",
      alt: "Khanh at booth D3 in front of the AI-Activated Robotic Arm poster",
      kind: "photo",
      width: 720, height: 960,
    },
    link: { href: "/certificates/wico-2025-certificate.jpg", label: "View certificate" },
  },
  {
    id: "aigc-2025",
    title: "Gold Medal at AIGC 2025, Singapore",
    date: "May 2025",
    description:
      "Won a Gold Medal at the Advanced Innovation Global Competition for a machine-learning system that detects diabetic retinopathy from retinal images.",
    image: {
      src: "/moments/aigc-2025.jpg",
      alt: "Four students in formal clothes holding certificates on stage, beside a competition official",
      kind: "photo",
      width: 819, height: 744,
    },
    link: { href: "/certificates/aigc-2025-certificate.jpg", label: "View certificate" },
  },
  {
    id: "science-fair-2024",
    title: "Science Fair 2024: FeliCity",
    date: "2024",
    description:
      "Worked on logistics for the science fair run by my high school's Society of Open Science, as a member of its logistics department.",
    image: {
      src: "/moments/science-fair-2024.jpg",
      alt: "The Science Fair 2024 organizing team in front of the purple FeliCity banner",
      kind: "photo",
      width: 1400, height: 821,
    },
  },
  {
    id: "inequalities-book-2023",
    title: "Proofreading a book on inequalities",
    date: "July 2023",
    description:
      "Helped check and correct a Vietnamese textbook on inequalities for middle-school students. The authors thank me by name in the foreword.",
  },
];

// Group moments by the year at the end of their date ("Fall 2026" -> 2026).
function byYear(items: Achievement[]) {
  const groups: { year: string; items: Achievement[] }[] = [];
  for (const item of items) {
    const year = item.date.match(/\d{4}/)?.[0] ?? "Earlier";
    const last = groups[groups.length - 1];
    if (last && last.year === year) last.items.push(item);
    else groups.push({ year, items: [item] });
  }
  return groups;
}

export default function PortfolioAchievements() {
  return (
    <div className="divide-y divide-light-grey">
      {byYear(achievements).map((group) => (
        <Band
          key={group.year}
          id={`moments-${group.year}`}
          label={<span className="tabular-nums">{group.year}</span>}
          className="py-12"
        >
          <ol className="divide-y divide-light-grey/60">
            {group.items.map((a) => {
              const photo = a.image?.kind === "photo" ? a.image : undefined;
              const logo = a.image?.kind === "logo" ? a.image : undefined;
              return (
                <li
                  key={a.id}
                  id={a.id}
                  className={`grid scroll-mt-20 gap-x-10 gap-y-5 py-8 first:pt-0 last:pb-0 ${
                    photo ? "md:grid-cols-[minmax(0,1fr)_17rem]" : ""
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-dark-grey">{a.date}</p>
                    <div className="mt-1 flex items-start gap-3">
                      {logo && (
                        <span className="relative mt-0.5 h-10 w-10 shrink-0 overflow-hidden rounded-md bg-off-white">
                          <Image
                            src={logo.src}
                            alt={logo.alt}
                            fill
                            sizes="40px"
                            className="object-contain"
                          />
                        </span>
                      )}
                      <h3 className="text-xl font-semibold tracking-tight text-off-black sm:text-2xl">
                        {a.title}
                      </h3>
                    </div>
                    <p className="mt-3 max-w-[60ch] leading-relaxed text-dark-grey">
                      {a.description}
                    </p>
                    {a.link && (
                      <p className="mt-2">
                        <SourceLink href={a.link.href} label={a.link.label} />
                      </p>
                    )}
                  </div>
                  {photo && (
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 768px) 272px, (min-width: 420px) 384px, 100vw"
                      className="h-auto w-full max-w-sm self-start rounded-lg bg-off-white md:max-w-none"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </Band>
      ))}
    </div>
  );
}
