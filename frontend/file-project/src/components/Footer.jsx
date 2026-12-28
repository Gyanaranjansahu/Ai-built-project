import { Link } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const socials = [
  { icon: FaGithub, label: "GitHub", href: "https://github.com/Gyanaranjansahu" },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gyanaranjan-sahu-6331a8333?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  { icon: FaTwitter, label: "Twitter", href: "https://twitter.com/Gyanaranjansahu" },
];

const productLinks = [
  { name: "Analyze Resume", path: "/analyze" },
  { name: "Services", path: "/services" },
  { name: "Dashboard", path: "/dashboard" },
];

const companyLinks = [
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Login", path: "/login" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#09090b] text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100">
                <FileText size={16} strokeWidth={2} />
              </div>
              <span className="text-base font-semibold tracking-tight">
                Resume<span className="text-zinc-400">AI</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Practical resume analysis that scores your fit against real job
              descriptions and flags missing keywords before you apply.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-900 hover:text-zinc-100"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Inline CTA bar */}
        <div className="mt-14 flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-medium text-white">
              Ready to check your resume?
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Upload your PDF and get an instant keyword and ATS breakdown.
            </p>
          </div>

          <Link
            to="/analyze"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
          >
            Analyze now
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ResumeAI. All rights reserved.</p>
          <p>Built by Gyanaranjan Sahu</p>
        </div>
      </div>
    </footer>
  );
}