import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileUp,
  SlidersHorizontal,
  GitCompare,
  Check,
  AlertCircle,
  Lock,
  Clock,
} from "lucide-react";

import ConfidenceRing from "../components/ConfidenceRing";
import Navbar from "./Nav";
import Footer from "./Footer";

const steps = [
  {
    number: "01",
    icon: FileUp,
    title: "Upload your resume",
    copy: "Drop a PDF or DOCX. We extract your work history, technical stack, and quantifiable achievements without altering formatting.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Set your target role",
    copy: "Paste a job description or pick a target track so benchmarks match what hiring managers actually screen for.",
  },
  {
    number: "03",
    icon: GitCompare,
    title: "Fix gaps & apply",
    copy: "Review your ATS score, missing keywords, and specific line-by-line suggestions before you hit submit.",
  },
];

const matchedSkills = ["React", "Node.js", "TypeScript", "REST APIs"];
const missingSkills = ["GraphQL", "CI/CD"];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative border-b border-zinc-800/80">
          {/* Subtle architectural dot pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            style={{
              backgroundImage:
                "radial-gradient(#52525b 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "linear-gradient(to bottom, black 20%, transparent 90%)",
            }}
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-12 lg:gap-12 lg:py-28">
            {/* LEFT COLUMN */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                ATS Resume Scoring &amp; Analysis
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                See how your resume performs before recruiters do.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400">
                Compare your resume directly against real job descriptions.
                Identify missing keywords, score your fit, and get clear edits
                to pass screening filters.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/analyze"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  Analyze resume
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
                >
                  Open dashboard
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500">
                <div className="flex items-center gap-2">
                  <Lock size={14} className="text-zinc-400" />
                  Private by default
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-zinc-400" />
                  Results in under 10 seconds
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: REALISTIC PRODUCT PREVIEW */}
            <div className="lg:col-span-6 lg:pl-6">
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/70 shadow-2xl shadow-black/60">
                {/* Window bar */}
                <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/60 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <div className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500">
                    report_frontend_eng.pdf
                  </span>
                </div>

                {/* Card body */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        Target Position
                      </p>
                      <h2 className="mt-1 text-lg font-semibold text-white">
                        Frontend Engineer
                      </h2>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        Last scanned just now • 12 requirements checked
                      </p>
                    </div>

                    <div className="shrink-0">
                      <ConfidenceRing value={92} size={76} strokeWidth={7} />
                    </div>
                  </div>

                  {/* Skill breakdown */}
                  <div className="mt-6 space-y-4 border-t border-zinc-800/80 pt-5">
                    <div>
                      <div className="mb-2.5 flex items-center justify-between text-xs">
                        <span className="font-medium text-zinc-300">
                          Matched skills
                        </span>
                        <span className="text-emerald-400">4 / 6 core</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {matchedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
                          >
                            <Check size={12} />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2.5 text-xs font-medium text-zinc-300">
                        Suggested additions
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {missingSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-300"
                          >
                            <AlertCircle size={12} />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              How it works
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              From raw PDF to application-ready
            </h2>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex flex-col bg-[#09090b] p-7 transition-colors hover:bg-zinc-900/50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200">
                    <step.icon size={18} />
                  </div>
                  <span className="font-mono text-xs text-zinc-600">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-base font-medium text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}