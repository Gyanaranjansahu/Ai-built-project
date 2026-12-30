import { useContext, useEffect, useState } from "react";
import {
  Code2,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Target,
  Loader2,
} from "lucide-react";
import { authContext } from "../authentication/authcontect";

export default function TechnicalQuestions() {
  const [open, setOpen] = useState(0);
  const { report, getReport, reportLoading, reportError } = useContext(authContext);

  useEffect(() => {
    async function fetchReport() {
      await getReport();
    }

    fetchReport().catch(() => {});
  }, [getReport]);

  const questions = report?.technicalQuestions || [];

  if (reportLoading) return <div className="flex min-h-64 items-center justify-center gap-2 text-sm text-zinc-400"><Loader2 size={17} className="animate-spin"/>Loading technical questions…</div>;
  if (reportError) return <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-sm text-red-300">{reportError}</div>;

  return (
    <div className="space-y-6 text-zinc-100">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
            <Code2 size={18} />
          </div>

          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Technical Questions
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {report?.title
                ? `Tailored technical interview prep for ${report.title}`
                : "Recommended technical questions with model answers"}
            </p>
          </div>
        </div>

        {questions.length > 0 && (
          <span className="w-fit rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-400">
            {questions.length} {questions.length === 1 ? "question" : "questions"}
          </span>
        )}
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {questions.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-6 py-12 text-center">
            <p className="text-sm font-medium text-zinc-300">
              No technical questions available
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Run a resume analysis to generate tailored technical questions.
            </p>
          </div>
        ) : (
          questions.map((item, index) => {
            const isOpen = open === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? "border-zinc-700 bg-zinc-900/50"
                    : "border-zinc-800 bg-zinc-900/20 hover:border-zinc-700"
                }`}
              >
                {/* Trigger */}
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors"
                >
                  <div className="space-y-2">
                    <span className="inline-block rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                      Q{String(index + 1).padStart(2, "0")}
                    </span>

                    <h2 className="text-sm font-medium leading-snug text-zinc-100 sm:text-base">
                      {item.question}
                    </h2>
                  </div>

                  <div className="mt-0.5 shrink-0 text-zinc-500">
                    {isOpen ? (
                      <ChevronUp size={18} className="text-zinc-200" />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </div>
                </button>

                {/* Expanded Answer Content */}
                {isOpen && (
                  <div className="space-y-4 border-t border-zinc-800/80 bg-zinc-950/40 p-5">
                    {/* Model Answer */}
                    <div>
                      <div className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-400">
                        <MessageSquare size={14} className="text-zinc-300" />
                        <span>Recommended answer</span>
                      </div>

                      <p className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-sm leading-relaxed text-zinc-300">
                        {item.answer}
                      </p>
                    </div>

                    {/* Interviewer Intention */}
                    {item.intention && (
                      <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/40 p-4">
                        <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-zinc-300">
                          <Target size={14} className="text-zinc-400" />
                          <span>What the interviewer looks for</span>
                        </div>

                        <p className="text-xs leading-relaxed text-zinc-400">
                          {item.intention}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
