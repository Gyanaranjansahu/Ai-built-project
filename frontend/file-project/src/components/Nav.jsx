import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 left-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-zinc-800/80 bg-[#09090b]/90 backdrop-blur-md"
          : "border-zinc-800/40 bg-[#09090b]"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100">
            <FileText size={16} strokeWidth={2} />
          </div>
          <span className="text-base font-semibold tracking-tight">
            Resume<span className="text-zinc-400">AI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/dashboard"
            className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
          >
            Dashboard
          </Link>
          <Link
            to="/analyze"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
          >
            Analyze resume
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-zinc-800 bg-[#09090b] px-6 py-4 md:hidden">
          <div className="flex flex-col space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-zinc-800/80 pt-4">
            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 py-2.5 text-center text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
            >
              Dashboard
            </Link>
            <Link
              to="/analyze"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-zinc-100 py-2.5 text-center text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              Analyze resume
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Nav;