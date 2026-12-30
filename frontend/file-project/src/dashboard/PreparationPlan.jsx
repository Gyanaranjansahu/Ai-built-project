import { useContext, useEffect, useState } from "react";
import {
  CalendarDays,
  Check,
  Target,
  Loader2,
} from "lucide-react";
import { authContext } from "../authentication/authcontect.jsx";

export default function PreparationPlan() {
  const { report, getReport, reportLoading, reportError } = useContext(authContext);

  useEffect(() => {
    async function fetchReport() {
      await getReport();
    }

    fetchReport().catch(() => {});
  }, [getReport]);

  const rawPreparationPlan = report?.preparationPlan || [];
  const skillGaps = report?.skillGaps || [];

  const [completedTasks, setCompletedTasks] = useState({});

  const toggleTask = (dayId, taskIdx) => {
    const key = `${dayId}-${taskIdx}`;
    setCompletedTasks((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const totalTasks = rawPreparationPlan.reduce(
    (acc, day) => acc + (day.tasks?.length || 0),
    0
  );
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progressPercent = totalTasks
    ? Math.round((completedCount / totalTasks) * 100)
    : 0;

  if (reportLoading) return <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-zinc-400"><Loader2 size={17} className="animate-spin"/>Loading your preparation plan…</div>;
  if (reportError) return <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-sm text-red-300">{reportError}</div>;

  return (
    <div className="space-y-8 text-zinc-100">
      {/* Header & Progress */}
      <div className="flex flex-col gap-6 border-b border-zinc-800/80 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
            <CalendarDays size={18} />
          </div>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              7-Day Preparation Plan
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Daily study roadmap tailored from your resume analysis.
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full shrink-0 rounded-lg border border-zinc-800 bg-zinc-950/60 p-3.5 md:w-64">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-zinc-400">
              Progress ({completedCount}/{totalTasks})
            </span>
            <span className="font-mono font-medium text-zinc-200">
              {progressPercent}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-zinc-100 transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Focus Areas (Skill Gaps) */}
      {skillGaps.length > 0 && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2.5">
            <Target size={16} className="text-zinc-400" />
            <h2 className="text-sm font-semibold text-white">Focus Areas</h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGaps.map((item, idx) => (
              <div
                key={item._id || idx}
                className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5"
              >
                <span className="truncate text-sm font-medium text-zinc-200">
                  {item.skill}
                </span>

                {item.severity && (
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
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Timeline Roadmap */}
      {rawPreparationPlan.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-6 py-12 text-center">
          <p className="text-sm font-medium text-zinc-300">
            No preparation plan available
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Run a resume analysis to generate your 7-day study roadmap.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {rawPreparationPlan.map((dayItem) => {
            const dayId = dayItem._id || dayItem.day;
            const dayTotal = dayItem.tasks?.length || 0;
            const dayDone =
              dayItem.tasks?.filter((_, idx) => completedTasks[`${dayId}-${idx}`])
                .length || 0;

            return (
              <div
                key={dayId}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/20"
              >
                {/* Day Header */}
                <div className="flex items-center justify-between gap-4 border-b border-zinc-800/80 bg-zinc-950/40 px-5 py-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 font-mono text-xs font-medium text-zinc-200">
                      D{dayItem.day}
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                        Day {dayItem.day}
                      </p>
                      <h2 className="text-sm font-semibold text-white sm:text-base">
                        {dayItem.focus}
                      </h2>
                    </div>
                  </div>

                  <span className="shrink-0 font-mono text-xs text-zinc-500">
                    {dayDone}/{dayTotal} done
                  </span>
                </div>

                {/* Tasks Checklist */}
                <div className="divide-y divide-zinc-800/60">
                  {dayItem.tasks?.map((taskText, taskIdx) => {
                    const isDone = Boolean(completedTasks[`${dayId}-${taskIdx}`]);

                    return (
                      <button
                        key={taskIdx}
                        type="button"
                        onClick={() => toggleTask(dayId, taskIdx)}
                        className="flex w-full items-start gap-3.5 px-5 py-3.5 text-left transition-colors hover:bg-zinc-900/50"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                            isDone
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                              : "border-zinc-700 bg-zinc-950 text-transparent"
                          }`}
                        >
                          <Check size={11} strokeWidth={3} />
                        </span>

                        <span
                          className={`text-sm leading-relaxed transition-colors ${
                            isDone
                              ? "text-zinc-500 line-through"
                              : "text-zinc-300"
                          }`}
                        >
                          {taskText}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
