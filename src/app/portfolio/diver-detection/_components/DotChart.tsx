import React from "react";
import type { ChartRow } from "@/data/diver";

const pct = (v: number, max: number) => `${(v / max) * 100}%`;

/**
 * One row per item: a dot on a shared scale, with its value written out.
 * `from` adds a hollow dot, `std` a whisker. Every value is text, so the
 * drawing itself is hidden from screen readers.
 */
const DotChart: React.FC<{
  title: string;
  rows: ChartRow[];
  max: number;
  ticks: number[];
  format: (v: number) => string;
  legend?: { from: string; to: string };
  note: string;
}> = ({ title, rows, max, ticks, format, legend, note }) => (
  <figure className="mt-8 max-w-[46rem]">
    <figcaption className="text-sm font-medium text-off-black">{title}</figcaption>
    {legend && (
      <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-dark-grey">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full border-2 border-cool-grey" />
          {legend.from}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-off-black" />
          {legend.to}
        </span>
      </p>
    )}
    <ul className="mt-4 divide-y divide-light-grey border-y border-light-grey">
      {rows.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-3 sm:grid-cols-[14rem_minmax(0,1fr)_7.5rem]"
        >
          <p className={`leading-snug ${row.highlight ? "font-semibold text-off-black" : "text-off-black/90"}`}>
            {row.label}
            {row.detail && (
              <span className="block text-sm font-normal text-dark-grey">{row.detail}</span>
            )}
          </p>
          <div
            aria-hidden="true"
            className="relative order-last col-span-2 mx-1.5 h-6 sm:order-none sm:col-span-1"
          >
            {ticks.map((t) => (
              <span
                key={t}
                className="absolute inset-y-0 w-px bg-light-grey"
                style={{ left: pct(t, max) }}
              />
            ))}
            {row.from !== undefined && (
              <>
                <span
                  className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-cool-grey/50"
                  style={{
                    left: pct(Math.min(row.from, row.to), max),
                    width: pct(Math.abs(row.to - row.from), max),
                  }}
                />
                <span
                  className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cool-grey bg-page"
                  style={{ left: pct(row.from, max) }}
                />
              </>
            )}
            {row.std !== undefined && (
              <span
                className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-cool-grey"
                style={{ left: pct(row.to - row.std, max), width: pct(2 * row.std, max) }}
              />
            )}
            <span
              className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-page ${
                row.highlight ? "bg-highlight-orange" : "bg-off-black"
              }`}
              style={{ left: pct(row.to, max) }}
            />
          </div>
          <p className="whitespace-nowrap text-right text-sm tabular-nums text-off-black">
            {row.from !== undefined && (
              <>
                <span className="text-dark-grey">{format(row.from)}</span>
                <span aria-hidden="true" className="px-1.5 text-cool-grey">→</span>
                <span className="sr-only"> to </span>
              </>
            )}
            <span className="font-semibold">{format(row.to)}</span>
            {row.from === undefined && row.std !== undefined && (
              <span className="text-dark-grey"> ± {format(row.std)}</span>
            )}
          </p>
        </li>
      ))}
    </ul>
    <div
      aria-hidden="true"
      className="grid gap-x-6 text-xs tabular-nums text-cool-grey sm:grid-cols-[14rem_minmax(0,1fr)_7.5rem]"
    >
      <span className="hidden sm:block" />
      <div className="relative mx-1.5 h-6">
        {ticks.map((t) => (
          <span key={t} className="absolute top-1.5 -translate-x-1/2" style={{ left: pct(t, max) }}>
            {format(t).replace(/\.?0+$/, "") || "0"}
          </span>
        ))}
      </div>
    </div>
    <p className="mt-2 max-w-[62ch] text-sm leading-snug text-cool-grey">{note}</p>
  </figure>
);

export default DotChart;
