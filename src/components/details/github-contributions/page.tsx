"use client";

import Heatmap, {
  heatmapThemeColors,
  type HeatmapData,
} from "@/components/8starlabs-ui/heatmap";
import { portfolioData } from "@/lib/information";
import Link from "next/link";
import { useEffect, useState } from "react";

type ContributionsResponse = {
  data?: HeatmapData;
  totalContributions?: number;
  startDate?: string;
  endDate?: string;
  error?: string;
};

const githubUrl =
  portfolioData.personalInfo.socials.find((s) => s.platform === "Github")
    ?.url ?? "https://github.com/noobie-sys";

const CONTRIBUTIONS_START_DATE = "2025-11-26";
const CONTRIBUTIONS_END_DATE = "2026-11-26";

function formatDateOnly(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateOnly(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getHeatmapRange() {
  return {
    start: parseDateOnly(CONTRIBUTIONS_START_DATE),
    end: parseDateOnly(CONTRIBUTIONS_END_DATE),
  };
}

function filterContributions(data: HeatmapData) {
  const { start, end } = getHeatmapRange();
  const startStr = formatDateOnly(start);
  const endStr = formatDateOnly(end);

  const filtered = data.filter(
    (entry) => entry.date >= startStr && entry.date <= endStr,
  );

  const total = filtered.reduce((sum, entry) => sum + entry.value, 0);

  return {
    data: filtered,
    total,
    start,
    end,
  };
}

export default function GitHubContributions() {
  const [data, setData] = useState<HeatmapData>([]);
  const [range, setRange] = useState<{ start: Date; end: Date } | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/github/contributions")
      .then((res) => res.json())
      .then((json: ContributionsResponse) => {
        if (json.error) {
          setError(json.error);
          return;
        }

        if (!json.data?.length) {
          setError("No contribution data available.");
          return;
        }

        const filtered = filterContributions(json.data);

        if (!filtered.data.length) {
          setError("No contribution data available for this date range.");
          return;
        }

        setData(filtered.data);
        setTotal(filtered.total);
        setRange({ start: filtered.start, end: filtered.end });
      })
      .catch(() => setError("Failed to load GitHub contributions."))
      .finally(() => setLoading(false));
  }, []);

  const rangeLabel = range
    ? `${range.start.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} – ${range.end.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
    : "";

  return (
    <div className="flex flex-col gap-2 w-full relative z-3">
      <div className="flex items-center lowercase dark:text-zinc-100 text-black justify-between rounded-sm px-3 dark:bg-zinc-800/40 bg-zinc-300/50 p-3 backdrop-blur-2xl font-excon font-light">
        <h2 className="text-[16px] lowercase font-excon font-medium flex items-center gap-1.5 justify-center cursor-default select-none">
          GitHub Activity
        </h2>
        <Link
          href={githubUrl}
          target="_blank"
          className="text-[12.5px] tracking-wider animated-hover"
        >
          <span className="animated-navbar-line">view profile</span>
        </Link>
      </div>

      <div className="relative w-full dark:bg-zinc-300/10 bg-zinc-900/10 border border-zinc-200/5 dark:border-zinc-800/5 rounded-2xl p-5">
        {loading && (
          <div className="h-28 animate-pulse rounded-lg bg-zinc-300/40 dark:bg-zinc-700/40" />
        )}

        {!loading && error && (
          <p className="text-sm font-excon text-zinc-500 dark:text-zinc-400">
            {error}
          </p>
        )}

        {!loading && !error && range && data.length > 0 && (
          <div className="space-y-3 font-excon! lowercase!">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-excon text-zinc-500 dark:text-zinc-400">
                {total.toLocaleString()} contributions
              </p>
              <p className="text-[10px] font-excon text-zinc-400 dark:text-zinc-500">
                {rangeLabel}
              </p>
            </div>
            <div
              className="overflow-x-auto overflow-y-visible font-excon! lowercase!  w-full flex justify-center pb-2"
              data-lenis-prevent
            >
              <Heatmap
                data={data}
                startDate={range.start}
                endDate={range.end}
                className="font-excon! lowercase! cursor-pointer  "
                colorMode="discrete"
                colorScale={[...heatmapThemeColors.slice(1)]}
                cellSize={15}
                gap={2}
                daysOfTheWeek="none"
                valueDisplayFunction={(v) =>
                  `${v} contribution${v !== 1 ? "s" : ""}`
                }
              />
            </div>
            <div className="flex items-center justify-end gap-1.5 pt-1">
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                less
              </span>
              {heatmapThemeColors.map((color, index) => (
                <div
                  key={color}
                  className="rounded-sm border border-(--heatmap-cell-border)"
                  style={{
                    width: 12,
                    height: 12,
                    backgroundColor: color,
                  }}
                  aria-hidden
                  title={`Level ${index}`}
                />
              ))}
              <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                more
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
