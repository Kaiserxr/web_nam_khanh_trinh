"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { poses, type Pose } from "@/data/diver";
import { focusRing } from "@/components/SocialLinks";

const VIEWS = [
  { id: "front", label: "From the sonar", yaw: 0, pitch: 0 },
  { id: "side", label: "Side", yaw: Math.PI / 2, pitch: 0 },
  { id: "above", label: "Above", yaw: 0, pitch: Math.PI / 2 },
] as const;

const SWAY_MS = 4000; // one short turn to show depth, then it rests
const CAMERA = 6.5; // metres from the diver
const HALF_HEIGHT = 1.45; // metres visible above and below the diver

const buttonClass = (on: boolean) =>
  `min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${focusRing} ${
    on
      ? "border-cool-grey bg-light-grey text-off-black"
      : "border-light-grey text-dark-grey hover:border-cool-grey hover:text-off-black"
  }`;

/** The same moment from the camera and from the sonar, which can be turned. */
const SonarViewer: React.FC = () => {
  const [pose, setPose] = useState<Pose>(poses[0]);
  const [view, setView] = useState<string | null>("front");
  const [failed, setFailed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cache = useRef(new Map<string, Int16Array>());
  const points = useRef<Int16Array | null>(null);
  const poseRef = useRef(pose);
  const angle = useRef({ yaw: 0, pitch: 0, toYaw: 0, toPitch: 0 });
  const swayStart = useRef<number | null>(null);
  const visible = useRef(false);
  const frame = useRef(0);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const draw = useCallback((yaw: number, pitch: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.clearRect(0, 0, w, h);

    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    const scale = (h / 2 / HALF_HEIGHT) * CAMERA;
    // x away from the sonar, y left, z up -> screen
    const project = (x: number, y: number, z: number) => {
      const depth = x * cy + y * sy;
      const right = x * sy - y * cy;
      const up = z * cp + depth * sp;
      const k = scale / (CAMERA + depth * cp - z * sp);
      return [w / 2 + right * k, h / 2 - up * k] as const;
    };

    const data = points.current;
    if (data) {
      const size = Math.max(1.5, 1.4 * dpr);
      for (const onDiver of [false, true]) {
        ctx.fillStyle = onDiver ? "#FF7043" : "#9AA4AE";
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] >= 128 !== onDiver) continue;
          const [u, v] = project(data[i] / 1000, data[i + 1] / 1000, data[i + 2] / 1000);
          ctx.globalAlpha = (onDiver ? 0.55 : 0.3) + ((data[i + 3] & 127) / 127) * 0.45;
          ctx.fillRect(u, v, size, size);
        }
      }
    }

    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = "#EDEDED";
    ctx.lineWidth = dpr;
    ctx.beginPath();
    const c = poseRef.current.corners.map((p) => project(...p));
    for (let a = 0; a < 8; a++)
      for (const bit of [1, 2, 4])
        if (!(a & bit)) {
          ctx.moveTo(...c[a]);
          ctx.lineTo(...c[a | bit]);
        }
    ctx.stroke();
    ctx.globalAlpha = 1;
  }, []);

  // Draws until the view has settled, then stops.
  const run = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = (now: number) => {
      const a = angle.current;
      const ease = still ? 1 : 0.16;
      a.yaw += (a.toYaw - a.yaw) * ease;
      a.pitch += (a.toPitch - a.pitch) * ease;
      let sway = 0;
      if (swayStart.current !== null) {
        const t = (now - swayStart.current) / SWAY_MS;
        if (still || t >= 1) swayStart.current = null;
        else sway = Math.sin(Math.max(t, 0) * 2 * Math.PI) * 0.7;
      }
      draw(a.yaw + sway, a.pitch);
      const moving = Math.abs(a.toYaw - a.yaw) + Math.abs(a.toPitch - a.pitch) > 0.002;
      if (visible.current && (moving || swayStart.current !== null))
        frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [draw]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = new ResizeObserver(run);
    resize.observe(canvas);
    const seen = new IntersectionObserver(
      ([entry]) => {
        const first = entry.isIntersecting && !visible.current;
        visible.current = entry.isIntersecting;
        if (first) run();
      },
      { threshold: 0.25 }
    );
    seen.observe(canvas);
    return () => {
      resize.disconnect();
      seen.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [run]);

  useEffect(() => {
    let current = true;
    const show = (data: Int16Array) => {
      if (!current) return;
      poseRef.current = pose;
      points.current = data;
      swayStart.current = performance.now();
      setFailed(false);
      run();
    };
    const cached = cache.current.get(pose.id);
    if (cached) show(cached);
    else
      fetch(`/diver/${pose.id}.bin`)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.arrayBuffer();
        })
        .then((buffer) => {
          const data = new Int16Array(buffer);
          cache.current.set(pose.id, data);
          show(data);
        })
        .catch(() => current && setFailed(true));
    return () => {
      current = false;
    };
  }, [pose, run]);

  const turnTo = (id: string) => {
    const next = VIEWS.find((v) => v.id === id)!;
    const a = angle.current;
    a.yaw = Math.atan2(Math.sin(a.yaw), Math.cos(a.yaw)); // take the short way round
    a.toYaw = next.yaw;
    a.toPitch = next.pitch;
    swayStart.current = null;
    setView(id);
    run();
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const a = angle.current;
    a.toYaw = a.yaw = a.yaw - (e.clientX - drag.current.x) * 0.01;
    a.toPitch = a.pitch = Math.max(
      -0.3,
      Math.min(Math.PI / 2, a.pitch + (e.clientY - drag.current.y) * 0.01)
    );
    drag.current = { x: e.clientX, y: e.clientY };
    run();
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <section
      aria-labelledby="two-sensors"
      className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h2 id="two-sensors" className="text-2xl font-bold tracking-tight text-off-black sm:text-3xl">
          The same moment, twice
        </h2>
        <div role="group" aria-label="Diver pose" className="flex flex-wrap gap-2">
          {poses.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === pose.id}
              onClick={() => setPose(p)}
              className={buttonClass(p.id === pose.id)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-x-6 gap-y-8 lg:grid-cols-2">
        <figure className="min-w-0">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-off-white">
            {/* All three load up front, so switching pose never shows a gap */}
            {poses.map((p) => (
              <Image
                key={p.id}
                src={`/diver/${p.id}.jpg`}
                alt={p.photoAlt}
                fill
                priority={p.id === poses[0].id}
                loading={p.id === poses[0].id ? undefined : "eager"}
                sizes="(min-width: 1152px) 532px, (min-width: 1024px) 46vw, 100vw"
                className={`object-cover ${p.id === pose.id ? "" : "invisible"}`}
              />
            ))}
          </div>
          <figcaption className="mt-3 max-w-[52ch] text-sm leading-relaxed text-dark-grey">
            <span className="font-medium text-off-black">Camera.</span> Easy for a person
            to read, but only with enough light and clear water.
          </figcaption>
        </figure>

        <figure className="min-w-0">
          <div className="relative aspect-video overflow-hidden rounded-lg border border-light-grey">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={`3D sonar points for the same moment. ${pose.onDiver.toLocaleString("en-US")} points fall inside the box around the diver.`}
              className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { x: e.clientX, y: e.clientY };
                swayStart.current = null;
                setView(null);
              }}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            />
            {failed && (
              <p role="status" className="absolute inset-0 grid place-items-center bg-page p-6 text-center text-sm text-dark-grey">
                The sonar points didn&apos;t load. Refresh the page to try again.
              </p>
            )}
          </div>
          <figcaption className="mt-3 max-w-[56ch] text-sm leading-relaxed text-dark-grey">
            <span className="font-medium text-off-black">3D sonar.</span>{" "}
            <span className="tabular-nums">
              {pose.onDiver.toLocaleString("en-US")} of {pose.points.toLocaleString("en-US")}
            </span>{" "}
            points fall in the diver&apos;s box (orange), {pose.range} m away. A person drew this
            box; the model has to find it.
          </figcaption>
          <div role="group" aria-label="Turn the sonar view" className="mt-3 flex flex-wrap items-center gap-2">
            {VIEWS.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={view === v.id}
                onClick={() => turnTo(v.id)}
                className={buttonClass(view === v.id)}
              >
                {v.label}
              </button>
            ))}
            <span className="pl-1 text-sm text-cool-grey">or drag to turn</span>
          </div>
        </figure>
      </div>
      <p className="mt-6 text-sm text-cool-grey">
        Real frames from uScenes, recorded by ERA Lab and collaborators. Only points near the
        diver are drawn.
      </p>
    </section>
  );
};

export default SonarViewer;
