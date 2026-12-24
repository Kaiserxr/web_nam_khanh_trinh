import React from "react";
import Image from "next/image";
import { Band } from "@/components/PageShell";
import SourceLink from "@/components/SourceLink";
import { focusRing } from "@/components/SocialLinks";

type Achievement = {
  id: string;
  title: string;
  date: string;
  // Optional heading to file it under instead of the year, e.g. "High school"
  group?: string;
  description: string;
  // Optional small mark next to the title
  logo?: { src: string; alt: string };
  // Optional picture beside the text, with its pixel width and height.
  // Add `credit` for photos you didn't take or don't own.
  photo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    credit?: { text: string; href: string };
  };
  // Optional proof, e.g. a certificate in /public/certificates
  link?: { href: string; label: string };
};

// Add your moments here, newest first. Put photos in /public/moments.
// "logo" and "photo" are optional; leave them out for a text-only moment.
const achievements: Achievement[] = [
  {
    id: "icpc-2026",
    title: "Honorable Mention at the ICPC Southeast Regional",
    date: "November 2026",
    description:
      "Competed for the University of South Florida at the 2026 ICPC North America Southeast Regional, a regional round of the international college programming contest, and earned an Honorable Mention.",
    link: { href: "/certificates/icpc-2026-certificate.jpg", label: "View certificate" },
    logo: { src: "/logos/icpc.png", alt: "ICPC logo" },
    photo: {
      src: "/moments/icpc-2026.jpg",
      alt: "Nine students in matching navy contest shirts by a lake on the FIU campus",
      width: 1400, height: 933,
    },
  },
  {
    id: "7",
    title: "Research Assistant at ERA Lab",
    date: "October 2026",
    description:
      "Joined ERA Lab at the University of South Florida as an Undergraduate Research Assistant, researching 3D sonar-based object detection from underwater point clouds, sparse voxel attention, and multi-modal fusion architectures.",
    photo: {
      src: "/diver/flat.jpg",
      alt: "Diver swimming past the lab's underwater camera, one of the scenes used in this research",
      width: 1280, height: 720,
    },
    link: { href: "/portfolio/diver-detection", label: "See the research" },
    logo: { src: "/logos/era-lab.png", alt: "ERA Lab logo" },
  },
  {
    id: "6",
    title: "Technical Lead at SCP",
    date: "October 2026",
    description:
      "Became the Technical Lead of the Society of Competitive Programmers (SCP) at the University of South Florida. Led my first workshop, on the sliding window technique, with many more to come.",
    photo: {
      src: "/moments/scp-workshop-2026.jpg",
      alt: "Khanh explaining the sliding window technique on a projector screen to a classroom of students",
      width: 1280, height: 961,
    },
    logo: {
      src: "/moments/SCP.jpg",
      alt: "Society of Competitive Programmers logo" },
  },
  {
    id: "5",
    title: "Starting at the University of South Florida",
    date: "Fall 2026",
    description:
      "Began my B.S. in Computer Science at the University of South Florida in Tampa, Florida.",
    photo: {
      src: "/moments/usf-marshall-center.jpg",
      alt: "Bronze bull statues in front of the Marshall Student Center at USF",
      width: 1024, height: 774,
      credit: {
        text: "Photo: USF13, CC BY-SA 4.0",
        href: "https://commons.wikimedia.org/wiki/File:USF_Marshall_Student_Center_bulls.jpg",
      },
    },
    logo: {
      src: "/moments/USF.png",
      alt: "University of South Florida logo" },
  },
  {
    id: "inova-2025",
    title: "Gold Medal at INOVA 2025, Zagreb",
    date: "September 2025",
    description:
      "Won a Gold Medal at INOVA 2025 (49th International Invention Show) for ECO SMART RAIL TRANSIT, an AI-based railway safety monitoring system.",
    logo: { src: "/logos/inova.png", alt: "INOVA Zagreb International Invention Show logo" },
    photo: {
      src: "/moments/inova-2025.jpg",
      alt: "Gold medal from INOVA Zagreb 2025 on a red and white checked ribbon",
      width: 720, height: 960,
    },
    link: { href: "/certificates/inova-2025-certificate.jpg", label: "View certificate" },
  },
  {
    id: "3",
    title: "First research publication",
    date: "September 2025",
    description:
      "Published research in IJSRM comparing five machine-learning algorithms for predicting hotel booking cancellations; Random Forest reached 91.0% accuracy. Written with six co-authors.",
    photo: {
      src: "/moments/ijsrm-paper-2025.jpg",
      alt: "First page of the paper, Application of Machine Learning Algorithms in Prediction of Hotel Booking Cancellation",
      width: 995, height: 650,
    },
    link: { href: "https://ijsrm.net/index.php/ijsrm/article/view/6631", label: "Read the paper" },
  },
  {
    id: "volunteering-2025",
    title: "Volunteering in Hanoi and Lào Cai",
    date: "August 2025",
    description:
      "Helped organize lunches and folk games for eight families at SOS Children's Village Hanoi, and joined the Green Summer 2025 volunteer campaign in Chế Tạo, Lào Cai.",
    photo: {
      src: "/moments/sos-village-2025.jpg",
      alt: "Khanh receiving a certificate of appreciation",
      width: 463, height: 491,
    },
  },
  {
    id: "wico-2025",
    title: "Gold Medal at WICO 2025, Seoul",
    date: "July 2025",
    description:
      "Our team of four won a Gold Medal at the World Invention Creativity Olympic for a robotic arm that helps people with limited hand function. It responds to foot gestures on camera and spoken commands such as \"grasp\" and \"release\".",
    logo: { src: "/logos/wico.png", alt: "World Invention Creativity Olympic logo" },
    photo: {
      src: "/moments/wico-2025.jpg",
      alt: "Khanh at booth D3 in front of the AI-Activated Robotic Arm poster",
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
    logo: { src: "/logos/aigc.png", alt: "Advanced Innovation Global Competition logo" },
    photo: {
      src: "/moments/aigc-2025.jpg",
      alt: "Four students in formal clothes holding certificates on stage, beside a competition official",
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
    logo: { src: "/logos/society-of-open-science.png", alt: "Society of Open Science logo" },
    photo: {
      src: "/moments/science-fair-2024.jpg",
      alt: "The Science Fair 2024 organizing team in front of the purple FeliCity banner",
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
  {
    id: "amstronomy",
    title: "Amstronomy, the astronomy club",
    date: "2023 – 2024",
    group: "High school",
    description:
      "Member of the logistics department at Hanoi-Amsterdam High School's astronomy club.",
    logo: { src: "/logos/amstronomy.png", alt: "Amstronomy logo" },
    photo: {
      src: "/moments/amstronomy.jpg",
      alt: "Hands fitting a printed full moon into a painted cardboard frame at a club craft table",
      width: 1100, height: 823,
    },
    link: { href: "/certificates/amstronomy-certificate.jpg", label: "View certificate" },
  },
  {
    id: "ams-chess",
    title: "Ams Chess Academy",
    date: "8th generation",
    group: "High school",
    description:
      "In charge of teaching chess and running tournaments for Hanoi-Amsterdam High School's chess club, as a Member of Expertise.",
    logo: { src: "/logos/ams-chess.png", alt: "Ams Chess Academy logo" },
    photo: {
      src: "/moments/ams-chess-game.jpg",
      alt: "Khanh playing a timed chess game in the school hall, with more games at the tables behind",
      width: 1400, height: 967,
    },
    link: { href: "/certificates/ams-chess-certificate.jpg", label: "View certificate" },
  },
];

// Group moments by the year in their date ("Fall 2026" -> 2026), or by `group` if set.
function byYear(items: Achievement[]) {
  const groups: { year: string; items: Achievement[] }[] = [];
  for (const item of items) {
    const year = item.group ?? item.date.match(/\d{4}/)?.[0] ?? "Earlier";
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
          id={`moments-${group.year.toLowerCase().replace(/\s+/g, "-")}`}
          label={<span className="tabular-nums">{group.year}</span>}
          className="py-12"
        >
          <ol className="divide-y divide-light-grey/60">
            {group.items.map((a) => {
              const { photo, logo } = a;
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
                    <div className="max-w-sm self-start md:max-w-none">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 768px) 272px, (min-width: 420px) 384px, 100vw"
                      className="h-auto w-full rounded-lg bg-off-white"
                    />
                    {photo.credit && (
                      <a
                        href={photo.credit.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-11 items-center rounded-sm text-xs text-cool-grey underline decoration-cool-grey/50 underline-offset-4 hover:text-off-black ${focusRing}`}
                      >
                        {photo.credit.text}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                    </div>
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
