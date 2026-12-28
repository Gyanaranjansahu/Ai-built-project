import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  User,
  Briefcase,
  Upload,
  AlertCircle,
  Loader2,
  X,
  ArrowRight,
  Lock,
} from "lucide-react";
import Navbar from "./Nav";
import Footer from "./Footer";
import useAuth from "../authentication/hookcontroll";

export default function Analyze() {
  const [data, setData] = useState({
    resume: null,
    jobDescription: "",
    selfDescription: "",
  });

  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { resume, jobDescription, selfDescription } = data;
  const { generate, loading } = useAuth();

  const handleForm = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!resume) {
      setMessage("Please upload your resume (PDF).");
      return;
    }

    if (!selfDescription.trim()) {
      setMessage("Please enter a short summary about yourself.");
      return;
    }

    if (!jobDescription.trim()) {
      setMessage("Please paste the target job description.");
      return;
    }

    try {
      await generate({
        resume,
        jobDescription,
        selfDescription,
      });
      navigate("/dashboard/matchscore");
    } catch (error) {
      console.error("Analysis error:", error.response?.data || error.message);
      setMessage(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  const inputhandle = (e) => {
    const { name, value, files } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
    setMessage("");
  };

  const clearResume = (e) => {
    e.preventDefault();
    setData((prev) => ({ ...prev, resume: null }));
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main className="relative px-6 py-20 lg:py-24">
        {/* Subtle architectural dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(#52525b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "linear-gradient(to bottom, black 15%, transparent 80%)",
          }}
        />

        <section className="relative z-10 mx-auto max-w-3xl">
          {/* Header */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              New Analysis
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Check your resume fit
            </h1>

            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Upload your PDF resume, add a brief background summary, and paste
              the job description to get your ATS score and skill-gap report.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleForm} className="mt-10 space-y-5">
            {/* Error Message */}
            {message && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
              >
                <AlertCircle size={16} className="shrink-0" />
                <span>{message}</span>
              </div>
            )}

            {/* 1. Resume Upload */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
                  <FileText size={16} />
                </div>
                <div>
                  <h2 className="text-sm font-medium text-white">
                    Upload resume
                  </h2>
                  <p className="text-xs text-zinc-500">PDF format, up to 5 MB</p>
                </div>
              </div>

              {resume ? (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <FileText size={16} className="shrink-0 text-emerald-400" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-zinc-100">
                        {resume.name}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500">
                        {(resume.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearResume}
                    aria-label="Remove uploaded file"
                    className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-950/60 px-4 text-center transition-colors hover:border-zinc-500 hover:bg-zinc-950">
                  <Upload size={20} className="mb-2.5 text-zinc-400" />
                  <p className="text-sm font-medium text-zinc-200">
                    Click to upload or drag and drop
                  </p>
                  <span className="mt-1 text-xs text-zinc-500">
                    PDF files only
                  </span>
                  <input
                    type="file"
                    name="resume"
                    accept="application/pdf,.pdf"
                    onChange={inputhandle}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* 2. About You */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
                  <User size={16} />
                </div>
                <div>
                  <label
                    htmlFor="selfDescription"
                    className="block text-sm font-medium text-white"
                  >
                    About you
                  </label>
                  <p className="text-xs text-zinc-500">
                    Brief summary of your background, core stack, and goals
                  </p>
                </div>
              </div>

              <textarea
                id="selfDescription"
                name="selfDescription"
                value={selfDescription}
                onChange={inputhandle}
                rows={4}
                placeholder="e.g. Full-stack developer with 2 years of experience building MERN applications, REST APIs, and responsive UIs..."
                className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-3 text-sm leading-relaxed text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
              />
            </div>

            {/* 3. Target Role */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
                  <Briefcase size={16} />
                </div>
                <div>
                  <label
                    htmlFor="jobDescription"
                    className="block text-sm font-medium text-white"
                  >
                    Target job description
                  </label>
                  <p className="text-xs text-zinc-500">
                    Paste the full role requirements for accurate keyword matching
                  </p>
                </div>
              </div>

              <textarea
                id="jobDescription"
                name="jobDescription"
                value={jobDescription}
                onChange={inputhandle}
                rows={6}
                placeholder="Paste the job description here..."
                className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-3 text-sm leading-relaxed text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
              />
            </div>

            {/* Submit */}
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Lock size={13} />
                <span>Your resume is processed privately</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-100 px-6 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Run analysis
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </main>

      <Footer />

      {/* Full-Page Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-[#09090b]/90 px-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center shadow-2xl shadow-black/60">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950">
              <Loader2 size={20} className="animate-spin text-emerald-400" />
            </div>

            <h2 className="mt-4 text-base font-semibold text-white">
              Analyzing your resume
            </h2>

            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
              Comparing your experience, skills, and formatting against the job
              description. This usually takes a few seconds.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}