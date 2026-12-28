import { Brain, Target, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Nav";

const values = [
  {
    icon: Brain,
    title: "Structured Resume Parsing",
    tag: "Semantic",
    text: "Our parser evaluates context, experience impact, and skill coverage against real job descriptions rather than doing naive keyword counting.",
  },
  {
    icon: Target,
    title: "Outcome Focused",
    tag: "Practical",
    text: "Every recommendation is aimed at improving callback rates and role alignment instead of superficial formatting tweaks.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy First",
    tag: "Encrypted",
    text: "Your resume and career history stay private with encrypted transport and zero use of personal documents for model training.",
  },
];

const stats = [
  { value: "50K+", label: "Resumes analyzed", desc: "Across engineering, finance & ops" },
  { value: "92%", label: "Match precision", desc: "Benchmarked against live job posts" },
  { value: "3.2x", label: "Interview uplift", desc: "Reported average callback increase" },
  { value: "< 5s", label: "Turnaround time", desc: "Full ATS & keyword breakdown" },
];

const milestones = [
  {
    phase: "Phase 01",
    title: "Deterministic ATS Parsing",
    desc: "Built reliable extraction pipelines to mirror how major applicant tracking systems read sections, dates, and technical skills.",
  },
  {
    phase: "Phase 02",
    title: "Contextual Rewrite Suggestions",
    desc: "Added side-by-side comparisons against target job descriptions to highlight missing requirements and weak bullet phrasing.",
  },
  {
    phase: "Phase 03",
    title: "Role Alignment & Prep",
    desc: "Expanded the platform with dynamic skill-gap mapping and tailored interview preparation checklists.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative border-b border-zinc-800/80">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage: "radial-gradient(#52525b 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage: "linear-gradient(to bottom, black 20%, transparent 90%)",
            }}
          />

          <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                About ResumeAI
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                Built to take the guesswork out of getting shortlisted.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">
                We help candidates see exactly how their resume stacks up against
                real job descriptions—replacing vague career advice with clear,
                actionable feedback.
              </p>
            </div>

            {/* Stats grid */}
            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#09090b] p-6">
                  <div className="font-mono text-3xl font-semibold tracking-tight text-white">
                    {s.value}
                  </div>
                  <div className="mt-2 text-sm font-medium text-zinc-200">
                    {s.label}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Purpose & Problem */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Our Purpose
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Why we built ResumeAI
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Qualified applicants are routinely filtered out by automated
                screening systems before a recruiter ever opens their file.
                ResumeAI gives job seekers direct visibility into the same
                matching signals hiring teams rely on.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Our Approach
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                Data over subjectivity
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Generic resume tips often contradict each other. By comparing your
                exact document against the target role, we surface concrete skill
                gaps and formatting issues you can fix in minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="border-y border-zinc-800/80 bg-zinc-950/50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Core Principles
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Designed for trust, built for clarity
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {values.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-zinc-800 bg-[#09090b] p-6 transition-colors hover:border-zinc-700"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200">
                        <Icon size={18} />
                      </div>
                      <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Platform Evolution
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                  How the tool works under the hood
                </h3>
              </div>

              <Link
                to="/analyze"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-zinc-200 transition-colors hover:text-white"
              >
                Try the analyzer
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {milestones.map((m) => (
                <div
                  key={m.phase}
                  className="border-l border-zinc-700 pl-5"
                >
                  <span className="font-mono text-xs text-zinc-500">
                    {m.phase}
                  </span>
                  <h4 className="mt-1.5 text-base font-medium text-white">
                    {m.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}