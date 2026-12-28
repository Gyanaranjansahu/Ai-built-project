import { useState, useEffect } from "react";
import { Loader2, Check, Lock } from "lucide-react";
import Navbar from "../components/Nav.jsx";
import Footer from "../components/Footer";

const defaultSteps = [
  "Parsing resume structure",
  "Extracting skills & experience",
  "Comparing against role requirements",
  "Preparing final report",
];

export default function LoadingPage({
  message = "Analyzing your resume...",
}) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) =>
        prev < defaultSteps.length - 1 ? prev + 1 : prev
      );
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const progress = Math.round(((currentStep + 1) / defaultSteps.length) * 100);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center px-6 py-20">
        {/* Subtle architectural dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(#52525b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 60% 50% at 50% 50%, #000 30%, transparent 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100">
              <Loader2 size={18} className="animate-spin text-emerald-400" />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-white">
                {message}
              </h1>
              <p className="text-xs text-zinc-400">
                This usually takes a few seconds.
              </p>
            </div>
          </div>

          {/* Determinate Progress Bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-400">Progress</span>
              <span className="font-mono text-zinc-300">{progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-100 transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Step Checklist */}
          <div className="mt-6 space-y-3 border-t border-zinc-800/80 pt-5">
            {defaultSteps.map((step, idx) => {
              const isDone = idx < currentStep;
              const isCurrent = idx === currentStep;

              return (
                <div
                  key={step}
                  className={`flex items-center gap-3 text-sm transition-colors ${
                    isCurrent
                      ? "font-medium text-white"
                      : isDone
                      ? "text-zinc-400"
                      : "text-zinc-600"
                  }`}
                >
                  {isDone ? (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                  ) : isCurrent ? (
                    <Loader2
                      size={16}
                      className="h-5 w-5 shrink-0 animate-spin text-zinc-200 p-0.5"
                    />
                  ) : (
                    <span className="h-5 w-5 shrink-0 rounded-full border border-zinc-800" />
                  )}
                  <span>{step}</span>
                </div>
              );
            })}
          </div>

          {/* Security Footer */}
          <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
            <Lock size={12} />
            <span>Processed privately and encrypted</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}