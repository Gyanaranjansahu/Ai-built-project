import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Activity, BarChart3, LayoutDashboard, LogOut, Menu, ShieldCheck, Users, X } from "lucide-react";
import { getAdminStats, getAdminUsers, logout, setAdminUserBlocked } from "../authentication/api.control";
import AllUsers from "./AllUser";
import { authContext } from "../authentication/authcontect";

const number = (value) => new Intl.NumberFormat().format(Number(value || 0));

export default function AdminDashboard() {
  const { admin, adminLoading, refreshUser, refreshAdmin, setAdmin } = useContext(authContext);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [usersLoading, setUsersLoading] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState(null);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const loadUsers = useCallback(async () => {
    setUsersLoading(true);
    try { const data = await getAdminUsers(); setUsers(data.users || []); }
    catch (err) { setError(err.response?.data?.message || "Could not load user accounts."); }
    finally { setUsersLoading(false); }
  }, []);

  useEffect(() => {
    let active = true;
    getAdminStats().then((summary) => {
      if (!active) return;
      setStats(summary);
    }).catch((err) => {
      if (!active) return;
      if ([401, 403].includes(err.response?.status)) navigate("/admin_login", { replace: true });
      else setError(err.response?.data?.message || "Could not load admin dashboard.");
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [navigate]);

  useEffect(() => { if (page === "users" && users.length === 0) loadUsers(); }, [page, users.length, loadUsers]);

  const signOut = async () => {
    try { await logout(); }
    finally {
      setAdmin(null);
      await Promise.all([refreshUser(), refreshAdmin()]);
      navigate("/admin_login", { replace: true });
    }
  };
  const toggleUserBlocked = async (user) => {
    const nextBlockedState = !user.isBlocked;
    setUpdatingUserId(user._id);
    setError("");
    try {
      const result = await setAdminUserBlocked(user._id, nextBlockedState);
      setUsers((current) => current.map((item) => item._id === user._id ? result.user : item));
      setStats((current) => current ? {
        ...current,
        blockedUsers: Math.max(0, Number(current.blockedUsers || 0) + (nextBlockedState ? 1 : -1)),
      } : current);
    } catch (err) {
      setError(err.response?.data?.message || "Could not update this account.");
    } finally {
      setUpdatingUserId(null);
    }
  };
  const nav = [{ id: "overview", label: "Overview", icon: LayoutDashboard }, { id: "users", label: "Users", icon: Users }];
  const cards = [
    { label: "Registered users", value: stats?.totalUsers, icon: Users, tone: "bg-blue-50 text-blue-600" },
    { label: "Resume analyses", value: stats?.totalAnalyses ?? stats?.totalResumeAnalysis, icon: Activity, tone: "bg-violet-50 text-violet-600" },
    { label: "Average ATS score", value: `${Number(stats?.averageScore || 0).toFixed(1)}%`, icon: BarChart3, tone: "bg-emerald-50 text-emerald-600" },
    { label: "Blocked accounts", value: stats?.blockedUsers, icon: ShieldCheck, tone: "bg-amber-50 text-amber-600" },
  ];

  if (loading || adminLoading) return <main className="grid min-h-screen place-items-center bg-slate-50 text-sm text-slate-500">Loading admin workspace…</main>;
  return <div className="min-h-screen bg-slate-50 text-slate-900">
    {menuOpen && <button aria-label="Close navigation overlay" onClick={()=>setMenuOpen(false)} className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-slate-950 text-white transition-transform lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-5"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-500"><ShieldCheck size={21}/></div><div><p className="font-bold tracking-tight">ResumeAI</p><p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Admin console</p></div></div><button onClick={()=>setMenuOpen(false)} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 lg:hidden"><X size={19}/></button></div>
      <nav className="space-y-1 px-3 py-6">{nav.map(({id,label,icon:Icon})=><button key={id} onClick={()=>{setPage(id);setMenuOpen(false);setError("");}} className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${page===id ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}><Icon size={18}/>{label}</button>)}</nav>
      <div className="mt-auto border-t border-white/10 p-4"><div className="mb-3 flex items-center gap-3 rounded-xl bg-white/5 p-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-slate-700 text-xs font-bold">{(admin?.name || "A").slice(0,1).toUpperCase()}</div><div className="min-w-0"><p className="truncate text-sm font-semibold">{admin?.name || "Administrator"}</p><p className="truncate text-xs text-slate-400">{admin?.email}</p></div></div><button onClick={signOut} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-300"><LogOut size={17}/> Sign out</button></div>
    </aside>
    <div className="lg:pl-64"><header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8"><div className="flex items-center gap-3"><button onClick={()=>setMenuOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"><Menu size={21}/></button><div><h1 className="text-lg font-bold">{page === "users" ? "User management" : "Overview"}</h1><p className="hidden text-xs text-slate-500 sm:block">Application activity and account health</p></div></div><span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>Admin session</span></header>
      <main className="mx-auto max-w-7xl p-4 sm:p-8">{error && page !== "users" && <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}{page === "users" ? <AllUsers users={users} loading={usersLoading} error={error} updatingUserId={updatingUserId} onToggleBlock={toggleUserBlocked}/> : <><div className="mb-7"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Workspace</p><h2 className="mt-1 text-2xl font-bold tracking-tight">Good to see you, {admin?.name?.split(" ")[0] || "Admin"}</h2><p className="mt-1 text-sm text-slate-500">Here’s what’s happening across your platform.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({label,value,icon:Icon,tone})=><article key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-slate-500">{label}</p><span className={`grid h-10 w-10 place-items-center rounded-xl ${tone}`}><Icon size={19}/></span></div><p className="mt-5 text-3xl font-bold tracking-tight">{typeof value === "number" ? number(value) : value ?? "—"}</p><p className="mt-1 text-xs text-slate-400">Live platform data</p></article>)}</div><section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="font-bold">User directory</h3><p className="mt-1 text-sm text-slate-500">Review accounts and their registration details.</p></div><button onClick={()=>setPage("users")} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">View users</button></div></section></>}</main>
    </div>
  </div>;
}
