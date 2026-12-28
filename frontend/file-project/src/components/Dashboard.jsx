import { useContext, useEffect, useState } from "react";
import { useNavigate, Link, useLocation, Outlet } from "react-router-dom";
import {
  BarChart3,
  Code2,
  HeartHandshake,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  FileText,
  User,
  CalendarDays,
  ArrowRight,
  TrendingUp,
  Target,
  FileCheck2,
  Search,
  ChevronRight,
} from "lucide-react";
import useAuth from "../authentication/hookcontroll";
import { authContext } from "../authentication/authcontect.jsx";

const navLinks = [
  { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
  { name: "7-Day Plan", icon: CalendarDays, path: "/dashboard/7-day-plan" },
  { name: "ATS Score", icon: BarChart3, path: "/dashboard/matchscore" },
  { name: "Technical", icon: Code2, path: "/dashboard/technical" },
  { name: "Behavioral", icon: HeartHandshake, path: "/dashboard/behavioral" },
  { name: "Profile", icon: User, path: "/dashboard/profile" },
];

const quickTools = [
  {
    title: "7-Day Interview Prep",
    description: "Structured daily roadmaps to get interview-ready in a week.",
    icon: CalendarDays,
    path: "/dashboard/7-day-plan",
    badge: "Popular",
  },
  {
    title: "ATS Resume Scorer",
    description: "Analyze compatibility against target job descriptions.",
    icon: BarChart3,
    path: "/dashboard/matchscore",
    badge: "Core",
  },
  {
    title: "Technical Practice",
    description: "Tailored DSA and system design interview questions.",
    icon: Code2,
    path: "/dashboard/technical",
  },
  {
    title: "Behavioral Prep",
    description: "Practice STAR method responses tailored to your experience.",
    icon: HeartHandshake,
    path: "/dashboard/behavioral",
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { handleLogout, user, getReports } = useAuth();
  const { report, reports } = useContext(authContext);

  useEffect(() => {
    if (user && !report && reports.length === 0) {
      getReports();
    }
  }, [getReports, report, reports.length, user]);

  const onLogoutClick = async () => {
    if (handleLogout) await handleLogout();
    navigate("/login");
  };

  const isIndexPage =
    location.pathname === "/dashboard" || location.pathname === "/dashboard/";

  const userName = user?.data?.name || user?.data?.username || "User";

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white lg:h-screen lg:flex-row">
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 shrink-0 flex-col justify-between border-r border-zinc-800/80 bg-[#09090b] p-4 transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-6">
          {/* Brand */}
          <div className="flex items-center justify-between px-2 pt-1">
            <Link
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-100">
                <FileText size={16} strokeWidth={2} />
              </div>
              <span className="text-base font-semibold tracking-tight">
                Resume<span className="text-zinc-400">AI</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white lg:hidden"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            <p className="px-2.5 pb-2 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              Workspace
            </p>
            {navLinks.map(({ name, icon: Icon, path }) => {
              const isActive = location.pathname === path;
              return (
                <Link
                  key={name}
                  to={path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-900 text-white"
                      : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                  }`}
                >
                  <Icon
                    size={16}
                    className={isActive ? "text-white" : "text-zinc-500"}
                  />
                  <span className="truncate">{name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <div className="border-t border-zinc-800/80 pt-3">
          <button
            type="button"
            onClick={onLogoutClick}
            className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium text-zinc-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex h-full min-w-0 flex-1 flex-col overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-zinc-800/80 bg-[#09090b]/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            <h1 className="text-base font-semibold tracking-tight text-white">
              Dashboard
            </h1>
          </div>

          {/* Search */}
          <div className="relative hidden w-full max-w-xs md:flex md:items-center">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 text-zinc-500"
            />
            <input
              type="text"
              placeholder="Search tools, plans..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 py-1.5 pl-9 pr-3 text-xs text-zinc-100 placeholder-zinc-500 outline-none transition-colors focus:border-zinc-600"
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/analyze"
              className="hidden items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-950 transition-colors hover:bg-white sm:inline-flex"
            >
              <span>New analysis</span>
            </Link>

            <Link
              to="/dashboard/profile"
              className="group flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-zinc-900/50 p-1 transition-colors hover:border-zinc-700 hover:bg-zinc-900 sm:pr-2.5"
              title="View Profile"
            >
              <div className="h-7 w-7 shrink-0 overflow-hidden rounded-md border border-zinc-800 bg-zinc-950">
                {user?.data?.profileImage ? (
                  <img
                    src={user.data.profileImage}
                    alt={userName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-zinc-400">
                    <User size={14} />
                  </div>
                )}
              </div>

              <span className="hidden max-w-[100px] truncate text-xs font-medium text-zinc-200 sm:block">
                {userName}
              </span>
              <ChevronRight
                size={13}
                className="hidden text-zinc-500 transition-transform group-hover:translate-x-0.5 sm:block"
              />
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {isIndexPage ? (
            <div className="mx-auto max-w-5xl space-y-8">
              {/* Welcome / Primary CTA */}
              <div className="flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-medium text-zinc-400">
                    Welcome back, {userName}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Optimize your resume for your next application
                  </h2>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Review your ATS compatibility score, close missing keyword
                    gaps, and work through your daily interview plan.
                  </p>
                </div>

                <Link
                  to="/dashboard/matchscore"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
                >
                  <span>Check ATS score</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              {/* Metrics */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="flex items-center gap-3.5 rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                    <TrendingUp size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Average match</p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      84%
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                    <Target size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Prep progress</p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      Day 3 / 7
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-xl border border-zinc-800 bg-zinc-900/30 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300">
                    <FileCheck2 size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500">Readiness</p>
                    <p className="mt-0.5 text-base font-semibold text-white">
                      High confidence
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Tools */}
              <div>
                <h3 className="mb-4 text-sm font-medium text-zinc-400">
                  Preparation modules
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {quickTools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <Link
                        key={tool.title}
                        to={tool.path}
                        className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 transition-colors hover:border-zinc-700 hover:bg-zinc-900/60"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-200">
                              <Icon size={17} />
                            </div>
                            {tool.badge && (
                              <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                                {tool.badge}
                              </span>
                            )}
                          </div>
                          <h4 className="mt-4 text-sm font-semibold text-white">
                            {tool.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                            {tool.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center gap-1 text-xs font-medium text-zinc-300 group-hover:text-white">
                          <span>Open</span>
                          <ArrowRight
                            size={13}
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="mx-auto min-h-[500px] max-w-5xl rounded-xl border border-zinc-800 bg-zinc-900/30 p-5 sm:p-6 lg:p-8">
              <Outlet />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}