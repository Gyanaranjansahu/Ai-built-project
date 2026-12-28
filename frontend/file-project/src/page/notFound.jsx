import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import Navbar from "../components/Nav";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center px-6 py-24">
        {/* Subtle architectural dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage: "radial-gradient(#52525b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 60% 50% at 50% 50%, #000 25%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            Error 404
          </span>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            This page didn&apos;t make the cut.
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
            The page you&apos;re looking for doesn&apos;t exist, moved, or never
            made it past the resume screen. Let&apos;s get you back on track.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <Link
              to="/analyze"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
            >
              <Compass size={16} />
              Analyze my fit
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}