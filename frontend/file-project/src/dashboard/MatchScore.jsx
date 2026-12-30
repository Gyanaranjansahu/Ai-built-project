import { useContext, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  BarChart3,
  Loader2,
} from "lucide-react";

import { authContext } from "../authentication/authcontect.jsx";

export default function MatchScore() {
  const { report, getReport, reportLoading } = useContext(authContext);
  const [searchParams] = useSearchParams();
  const reportId = searchParams.get("report");
  const [loadError, setLoadError] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function fetchReport() {
      setLoadError("");
      try {
        await getReport(reportId || undefined);
      } catch {
        setLoadError("We couldn’t load this resume result. Please try again.");
      }
    }

    fetchReport();
  }, [getReport, reportId]);

  const score = report?.matchScore || 0;
  const title = report?.title || "Job Role";
  const skillGaps = report?.skillGaps || [];

  useEffect(() => {
    if (!report) return;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;

      if (current >= score) {
        current = score;
        clearInterval(timer);
      }

      setCount(current);
    }, 15);

    return () => clearInterval(timer);
  }, [score, report]);

  const getTheme = (value) => {
    if (value >= 80) {
      return {
        text: "text-emerald-400",
        stroke: "stroke-emerald-400",
        badge: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
        label: "Strong Fit",
      };
    }
    if (value >= 60) {
      return {
        text: "text-zinc-100",
        stroke: "stroke-zinc-200",
        badge: "border-zinc-700 bg-zinc-800/80 text-zinc-200",
        label: "Moderate Fit",
      };
    }
    return {
      text: "text-amber-400",
      stroke: "stroke-amber-400",
      badge: "border-amber-500/20 bg-amber-500/10 text-amber-400",
      label: "Needs Work",
    };
  };

  const theme = getTheme(score);

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (count / 100) * circumference;

  if (reportLoading) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
        <p className="text-sm text-zinc-400">Loading match score report...</p>
      </div>
    );
  }

  if (!report) return <div className="flex min-h-[380px] flex-col items-center justify-center gap-3 text-center"><AlertCircle className="h-6 w-6 text-zinc-400"/><p className="text-sm text-zinc-300">{loadError || "No resume result is available yet."}</p><Link to="/analyze" className="mt-2 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-white">Start a new analysis</Link></div>;

  return (
    <div className="space-y-6 text-zinc-100">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
            <BarChart3 size={18} />
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-500">
              ATS Resume Report
            </p>
            <h1 className="mt-0.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {title}
            </h1>
          </div>
        </div>

        <Link
          to="/analyze"
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
        >
          <RotateCcw size={13} />
          <span>Analyze another</span>
        </Link>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Match Score Card */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/60 p-8 text-center lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Overall Match Score
          </p>

          <div className="relative mt-6 flex items-center justify-center">
            <svg className="h-44 w-44 -rotate-90 transform">
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-zinc-800"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="88"
                cy="88"
                r={radius}
                className={`${theme.stroke} transition-all duration-300 ease-out`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute flex items-baseline justify-center">
              <span
                className={`font-mono text-5xl font-semibold tracking-tight ${theme.text}`}
              >
                {count}
              </span>
              <span className="ml-0.5 font-mono text-lg text-zinc-500">%</span>
            </div>
          </div>

          <div
            className={`mt-5 inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${theme.badge}`}
          >
            {theme.label}
          </div>

          <p className="mt-3 max-w-[220px] text-xs leading-relaxed text-zinc-500">
            Based on keyword alignment, required skills, and role fit.
          </p>
        </div>

        {/* Skill Gaps Card */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Skill Gaps</h2>
              <p className="mt-0.5 text-xs text-zinc-500">
                Missing or under-represented competencies
              </p>
            </div>

            <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-400">
              {skillGaps.length}
            </span>
          </div>

          <div className="flex-1 p-5">
            {skillGaps.length > 0 ? (
              <div className="space-y-2.5">
                {skillGaps.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 rounded-lg border border-zinc-800/80 bg-zinc-900/40 px-4 py-3 transition-colors hover:border-zinc-700"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <AlertCircle
                        size={16}
                        className="shrink-0 text-zinc-400"
                      />
                      <p className="truncate text-sm font-medium text-zinc-200">
                        {item.skill}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                        item.severity === "high"
                          ? "border-red-500/20 bg-red-500/10 text-red-400"
                          : item.severity === "medium"
                          ? "border-amber-500/20 bg-amber-500/10 text-amber-400"
                          : "border-zinc-700 bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-full min-h-[180px] flex-col items-center justify-center text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 size={20} />
                </div>
                <p className="text-sm font-medium text-zinc-200">
                  No critical skill gaps found
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Your resume covers the core requirements for this role.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-white">
            Ready for the next step?
          </p>
          <p className="text-xs text-zinc-400">
            Jump into your tailored technical or behavioral prep questions.
          </p>
        </div>

        <Link
          to="/dashboard/technical"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
        >
          <span>Practice technical questions</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
