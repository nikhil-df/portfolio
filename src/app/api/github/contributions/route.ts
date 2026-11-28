import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const DEFAULT_USERNAME = "nikhil-df";
const GITHUB_GRAPHQL = "https://api.github.com/graphql";
const CONTRIBUTIONS_FROM = "2025-11-26T00:00:00Z";
const CONTRIBUTIONS_TO = "2026-11-26T23:59:59Z";

const CONTRIBUTIONS_QUERY = `
  query($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME ?? DEFAULT_USERNAME;

  if (!token) {
    return NextResponse.json(
      { error: "GITHUB_TOKEN is not configured in environment variables." },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: {
          username,
          from: CONTRIBUTIONS_FROM,
          to: CONTRIBUTIONS_TO,
        },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`GitHub GraphQL error: ${res.status}`);
    }

    const json = await res.json();

    if (json.errors?.length) {
      throw new Error(json.errors[0]?.message ?? "GitHub GraphQL query failed");
    }

    const calendar =
      json.data?.user?.contributionsCollection?.contributionCalendar;

    if (!calendar) {
      return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
    }

    const data = calendar.weeks.flatMap(
      (week: {
        contributionDays: { date: string; contributionCount: number }[];
      }) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          value: day.contributionCount,
        })),
    );

    return NextResponse.json(
      {
        totalContributions: calendar.totalContributions,
        data,
        startDate: data[0]?.date,
        endDate: data[data.length - 1]?.date,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      },
    );
  } catch (err) {
    console.error("GitHub contributions error:", err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { error: `Failed to fetch contributions: ${message}` },
      { status: 500 },
    );
  }
}
