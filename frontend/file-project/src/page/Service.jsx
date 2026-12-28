import { Link } from "react-router-dom";
import {
  FileSearch,
  BarChart3,
  Lightbulb,
  Target,
  MessageSquare,
  Briefcase,
  ArrowRight,
  Check,
} from "lucide-react";

import Navbar from "../components/Nav";
import Footer from "../components/Footer";

const features = [
  {
    icon: FileSearch,
    title: "Resume Analysis",
    badge: "Core",
    tagline: "Deep Scan",
    text: "Examine structure, formatting, tone, and hidden errors using parsing checks aligned with modern hiring standards.",
    colSpan: "lg:col-span-2",
    metrics: ["100+ formatting checks", "Tone & clarity audit"],
  },
  {
    icon: BarChart3,
    title: "ATS Optimization",
    badge: "Parser",
    tagline: "Screening Checks",
    text: "Check how common applicant tracking systems like Workday, Greenhouse, and Lever read your layout and headings.",
    colSpan: "lg:col-span-1",
    metrics: ["Parse verification", "Keyword extraction"],
  },
  {
    icon: Target,
    title: "Job Match Indexing",
    badge: "Alignment",
    tagline: "Targeted Edits",
    text: "Cross-reference your resume against a specific job description to surface missing skills and keyword gaps.",
    colSpan: "lg:col-span-1",
    metrics: ["Gap analysis", "Relevance scoring"],
  },
  {
    icon: Lightbulb,
    title: "Content Suggestions",
    badge: "Rewriting",
    tagline: "Impact Framing",
    text: "Turn passive bullet points into concrete, quantified achievement statements with clearer action verbs.",
    colSpan: "lg:col-span-2",
    metrics: ["Metric suggestions", "Active voice check"],
  },
  {
    icon: Briefcase,
    title: "Career & Skill Insights",
    badge: "Market",
    tagline: "Role Benchmarks",
    text: "Identify missing in-demand skills and experience gaps based on the requirements of your target track.",
    colSpan: "lg:col-span-1",
    metrics: ["Market benchmark", "Skill map"],
  },
  {
    icon: MessageSquare,
    title: "Interview Prep",
    badge: "Practice",
    tagline: "Tailored Q&A",
    text: "Generate role-specific behavioral and technical interview questions directly from the projects on your resume.",
    colSpan: "lg:col-span-2",
    metrics: ["STAR method prompts", "Mock scenarios"],
  },
];

export default function Services() {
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
              maskImage:
                "linear-gradient(to bottom, black 20%, transparent 90%)",
            }}
          />

          <div className="relative mx-auto max-w-6xl px-6 py-20 lg:py-28">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Services &amp; Capabilities
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
                Everything you need to get shortlisted.
              </h1>

              <p className="mt-5 text-base leading-relaxed text-zinc-400">
                A focused suite of tools to audit formatting, match job
                descriptions, sharpen bullet points, and prepare for interviews.
              </p>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className={`group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 p-7 transition-colors hover:border-zinc-700 hover:bg-zinc-900/70 ${item.colSpan}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
                        <Icon size={18} />
                      </div>
                      <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                        {item.badge}
                      </span>
                    </div>

                    <p className="mt-5 text-xs font-medium uppercase tracking-wider text-zinc-500">
                      {item.tagline}
                    </p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {item.text}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-5 text-xs text-zinc-400">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      {item.metrics.map((m) => (
                        <div key={m} className="flex items-center gap-1.5">
                          <Check size={13} className="shrink-0 text-emerald-500" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                    <ArrowRight
                      size={15}
                      className="text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 flex flex-col gap-5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Ready to check your resume?
              </h3>
              <p className="mt-1 text-sm text-zinc-400">
                Upload your PDF and get an immediate ATS compatibility breakdown.
              </p>
            </div>

            <Link
              to="/analyze"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              Start free analysis
              <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}