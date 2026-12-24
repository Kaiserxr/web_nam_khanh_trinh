import React from "react";
import Image from "next/image";
import { site } from "@/data/site";
import SonarField from "./SonarField";

// The owner's portrait as the object the sonar has locked onto: the fan sits
// behind it and coral detection brackets frame it. Shown at every screen size.
// The fan fades out before it reaches the text (below on phones, left on desktop).
const HeroPortrait: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative h-32 w-32 [@media(max-height:600px)]:h-24 [@media(max-height:600px)]:w-24 sm:h-40 sm:w-40 lg:h-72 lg:w-72 ${className}`}>
    <SonarField className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[45rem] max-w-none -translate-x-[42%] -translate-y-[56%] [mask-image:linear-gradient(to_bottom,black_55%,transparent_76%)] sm:w-[54rem] lg:w-[66rem] lg:-translate-x-1/2 lg:-translate-y-[54%] lg:[mask-image:linear-gradient(to_right,transparent_27%,black_42%)]" />
    <Image
      src={site.avatar}
      alt={`Portrait of ${site.name}`}
      fill
      priority
      sizes="(min-width: 1024px) 288px, (min-width: 640px) 160px, 128px"
      className="rounded-full object-cover"
    />
    <svg
      viewBox="0 0 100 100"
      className="pointer-events-none absolute -inset-2.5 lg:-inset-5"
      fill="none"
      stroke="#FF7043"
      strokeWidth="2"
      aria-hidden="true"
      focusable="false"
    >
      {["M1 12V1H12", "M88 1H99V12", "M99 88V99H88", "M12 99H1V88"].map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  </div>
);

export default HeroPortrait;
