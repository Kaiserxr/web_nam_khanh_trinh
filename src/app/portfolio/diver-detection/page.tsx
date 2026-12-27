import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { Band, PageHeader, PageShell } from "@/components/PageShell";
import SourceLink from "@/components/SourceLink";
import { focusRing } from "@/components/SocialLinks";
import { encoders, overfit, progress } from "@/data/diver";
import DotChart from "./_components/DotChart";
import SonarViewer from "./_components/SonarViewer";

export const metadata: Metadata = {
  title: "Diver Detection in 3D Sonar",
  description:
    "How Khanh N. Trinh raised a 3D sonar diver detector from 0.315 to 0.650 AP3D@0.35 at ERA Lab: more than 100 training runs, what worked and what failed.",
};

const REPO = "https://github.com/Kaiserxr/diver3d-sva";
const score = (v: number) => v.toFixed(3);
const percent = (v: number) => `${Math.round(v * 100)}%`;

const Text: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="max-w-[62ch] space-y-4 leading-relaxed text-dark-grey [&_strong]:font-semibold [&_strong]:text-off-black">
    {children}
  </div>
);

const bandClass = "py-14";

const DiverDetectionPage: React.FC = () => (
  <PageShell>
    <PageHeader
      title="Diver Detection in 3D Sonar"
      lede="An underwater robot has to know where its diver is, even when a camera can't see. Sonar still works in the dark, but it shows a person as a loose cloud of points. I train models to find the diver in it."
    >
      <p className="text-sm text-dark-grey">
        <span className="font-medium text-off-black">Undergraduate Research Assistant</span>, ERA
        Lab, University of South Florida. November 2026 – now.
      </p>
      <p className="mt-3 flex flex-wrap gap-x-7">
        <SourceLink href={REPO} label="Code" />
        <SourceLink href={`${REPO}/blob/main/docs/RESULTS.md`} label="Full results log" />
      </p>
    </PageHeader>

    <SonarViewer />

    <div className="mt-14 divide-y divide-light-grey border-t border-light-grey">
      <Band id="problem" label="Why it's hard" className={bandClass}>
        <Text>
          <p>
            <strong>Models built for self-driving cars don&apos;t transfer.</strong> I ran four
            pretrained LiDAR detectors on sonar without retraining them. All four scored about
            zero, because they marked cave walls and rocks as people.
          </p>
          <p>
            <strong>There is little data.</strong> The Diver3D training set has only about 20 scenes, so
            a model can memorize them instead of learning what a diver looks like.
          </p>
          <p>
            <strong>Divers don&apos;t stand still.</strong> A pedestrian is always upright. A
            diver can be flat, tilted or upright, and sonar returns a different shape each time.
          </p>
        </Text>
      </Band>

      <Band id="progress" label="What raised the score" className={bandClass}>
        <Text>
          <p>
            I built a detection head that works directly on the 3D grid, so every model could be
            tested the same way. Then I tested ideas one by one, over more than 100 training runs.
          </p>
        </Text>
        <DotChart
          title="Detection score, higher is better"
          rows={progress}
          max={0.8}
          ticks={[0, 0.2, 0.4, 0.6, 0.8]}
          format={score}
          note="AP3D@0.35: a detection counts when its 3D box overlaps the true box by at least 0.35 (intersection over union). A perfect score is 1. Mean ± standard deviation over three training runs, on scenes the model never trained on."
        />
        <div className="mt-8">
          <Text>
            <p>
              <strong>New architectures didn&apos;t help by themselves.</strong> I first tried
              about 15 attention designs from scratch, and none beat plain sparse convolution.
            </p>
            <p>
              <strong>Pretraining did.</strong> The same transformer went from 0.328 to 0.434
              when it started from weights learned on other 3D data.
            </p>
            <p>
              <strong>A better training recipe added even more.</strong> Mirroring scenes,
              turning them by up to 5°, shifting their height and averaging the model&apos;s
              weights took it to 0.569. Divers within two meters of the sonar, the hardest group,
              went from 0.12 to 0.31.
            </p>
            <p>
              <strong>Fixing a failed idea gave the best score so far: 0.650.</strong> Boxes that
              can lean made things worse at first. The story is in{" "}
              <a href="#failure" className={`rounded-sm text-off-black underline underline-offset-4 ${focusRing}`}>
                what failed, and how I fixed it
              </a>
              .
            </p>
          </Text>
        </div>
      </Band>

      <Band id="encoders" label="Choosing the model" className={bandClass}>
        <Text>
          <p>
            One good result could be luck, so I gave five pretrained models the same recipe and
            trained each one three times. All of them improved every time.
          </p>
        </Text>
        <DotChart
          title="Detection score (AP3D@0.35) before and after the new recipe"
          rows={encoders}
          max={0.65}
          ticks={[0, 0.2, 0.4, 0.6]}
          format={score}
          legend={{ from: "Before", to: "After" }}
          note="Mean of three runs each. The line through the solid dot is its standard deviation. Measured before the full-rotation and copy-paste step below."
        />
        <div className="mt-8">
          <Text>
            <p>
              The top three are tied, so I looked at cost and consistency.{" "}
              <strong>Utonia-small is my pick:</strong> it matches Sonata with a third of the
              parameters and trains almost three times faster, and its runs vary less than
              Utonia-tiny&apos;s.
            </p>
          </Text>
        </div>
      </Band>

      <Band id="failure" label="What failed, and how I fixed it" className={bandClass}>
        <Text>
          <p>
            At first my boxes could turn left and right but couldn&apos;t lean, although divers do. So
            I let the model predict the full rotation. The score fell from 0.569 to 0.460.
          </p>
          <p>
            To find out why, I tested that model on scenes it had trained on and on scenes it had
            never seen.
          </p>
        </Text>
        <DotChart
          title="Share of divers found by the full-rotation model, before the fix"
          rows={overfit}
          max={1}
          ticks={[0, 0.25, 0.5, 0.75, 1]}
          format={percent}
          legend={{ from: "Scenes it trained on", to: "New scenes" }}
          note="One training run, checked at epoch 12."
        />
        <div className="mt-8">
          <Text>
            <p>
              <strong>It wasn&apos;t a bug. The model had memorized its training scenes.</strong>{" "}
              For upright divers it predicted a lean of 1° in scenes it knew and 34° in new ones.
              Most upright examples come from only four scenes, so it had little to learn from.
            </p>
            <p>
              Two fixes didn&apos;t work. Showing each pose equally often lowered the score to
              0.410, and straightening the leaning boxes afterwards changed almost nothing.
            </p>
            <p>
              <strong>Copy-paste training did.</strong> It cuts divers out of some frames and
              places them in others, with every pose equally often, so the model sees far more
              variety. The score rose from 0.460 to 0.650 over three runs, and in a check of one
              run the lean on upright divers fell from 34° to 4°. I adapted the code from another
              team, APC_TDC, and changed several things in the recipe at once, so I can&apos;t
              credit copy-paste alone.
            </p>
          </Text>
        </div>
      </Band>

      <Band id="next" label="What's next" className={bandClass}>
        <Text>
          <p>
            <strong>Combining sonar with a camera.</strong> The sonar model above is my half. A
            teammate is building the camera half on DINOv3, a pretrained vision model, and we plan
            to fuse the two. The hard part is alignment: the two sensors record at the same time,
            but there is no reliable calibration yet that says which pixel matches which sonar
            point.
          </p>
          <p>
            <strong>Closing the gap.</strong> The team behind the Diver3D dataset reports 0.703
            with their own full-rotation model. That is on a different set of scenes, so the
            numbers can&apos;t be compared directly, but it shows there is room to improve.
          </p>
        </Text>
        <p className="mt-6 flex flex-wrap gap-x-7">
          <SourceLink href="https://arxiv.org/abs/2610.01644" label="Diver3D paper" />
          <SourceLink href="https://arxiv.org/abs/2608.27795" label="uScenes paper" />
        </p>
        <p className="mt-6 text-sm text-cool-grey">
          Python · PyTorch · OpenPCDet · Point Clouds · Transformers
        </p>
        <Link
          href="/portfolio"
          className={`mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-off-black ${focusRing}`}
        >
          <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>
      </Band>
    </div>
  </PageShell>
);

export default DiverDetectionPage;
