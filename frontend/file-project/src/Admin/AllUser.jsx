import { useMemo, useState } from "react";
import { CalendarDays, LockKeyhole, Mail, Search, ShieldCheck, UnlockKeyhole, Users } from "lucide-react";

function UserAvatar({ user, size = "h-10 w-10" }) {
  const validImage = user.profileImage && !user.profileImage.includes("default-profile-image.png");
  return <div className={`${size} grid shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 text-xs font-semibold text-slate-500`}>
    {validImage ? <img src={user.profileImage} alt="" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : (user.name || "U").slice(0, 1).toUpperCase()}
  </div>;
}

function BlockButton({ user, busy, onClick }) {
  const isAdmin = user.role === "admin";
  const Icon = user.isBlocked ? UnlockKeyhole : LockKeyhole;
  return <button type="button" disabled={busy || isAdmin} onClick={() => onClick(user)} className={`inline-flex min-w-24 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${user.isBlocked ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : "bg-red-50 text-red-700 hover:bg-red-100"}`}>
    <Icon size={14} />{busy ? "Saving…" : user.isBlocked ? "Unblock" : isAdmin ? "Admin" : "Block"}
  </button>;
}

export default function AllUsers({ users = [], loading = false, error = "", updatingUserId = null, onToggleBlock = () => {} }) {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) =>
      [user.name, user.email, user.role, user._id].some((value) => String(value || "").toLowerCase().includes(query)),
    );
  }, [users, search]);

  return <section className="space-y-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">Directory</p><h1 className="mt-1 text-2xl font-bold text-slate-900">Users</h1><p className="mt-1 text-sm text-slate-500">Search accounts and manage user access.</p></div>
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"><p className="text-xs text-slate-500">Total accounts</p><p className="mt-0.5 text-xl font-bold text-slate-900">{users.length}</p></div>
    </div>

    <div className="relative max-w-md"><Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, role or ID" aria-label="Search users" className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"/></div>
    {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}

    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {loading ? <div className="p-12 text-center text-sm text-slate-500">Loading user accounts…</div> : filtered.length === 0 ? <div className="p-12 text-center"><Users className="mx-auto text-slate-300"/><p className="mt-3 text-sm font-medium text-slate-700">No users found</p><p className="mt-1 text-xs text-slate-400">Try another search.</p></div> : <>
        <div className="divide-y divide-slate-100 md:hidden">{filtered.map((user) => <article key={user._id} className="space-y-3 p-4">
          <div className="flex min-w-0 items-center gap-3"><UserAvatar user={user} size="h-11 w-11"/><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{user.name || "Unnamed user"}</p><p className="truncate text-xs text-slate-500">{user.email}</p></div><span className="shrink-0 rounded-full bg-blue-50 px-2 py-1 text-[10px] font-semibold capitalize text-blue-700">{user.role || "user"}</span></div>
          <div className="flex items-center justify-between gap-3"><span className="flex min-w-0 items-center gap-1.5 truncate text-xs text-slate-400"><CalendarDays size={13}/>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</span><BlockButton user={user} busy={updatingUserId === user._id} onClick={onToggleBlock}/></div>
        </article>)}</div>

        <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[760px] text-left"><thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500"><tr><th className="px-5 py-4 font-semibold">Account</th><th className="px-5 py-4 font-semibold">Email</th><th className="px-5 py-4 font-semibold">Role / status</th><th className="px-5 py-4 font-semibold">Joined</th><th className="px-5 py-4 text-right font-semibold">Access</th></tr></thead><tbody className="divide-y divide-slate-100">{filtered.map((user) => <tr key={user._id} className="hover:bg-slate-50/70">
          <td className="px-5 py-4"><div className="flex items-center gap-3"><UserAvatar user={user}/><div><p className="text-sm font-semibold text-slate-800">{user.name || "Unnamed user"}</p><p className="text-xs text-slate-400">ID {String(user._id).slice(-8)}</p></div></div></td>
          <td className="px-5 py-4"><span className="inline-flex items-center gap-2 text-sm text-slate-600"><Mail size={15} className="text-slate-400"/>{user.email}</span></td>
          <td className="px-5 py-4"><span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700"><ShieldCheck size={13}/>{user.role || "user"}</span><span className={`ml-2 rounded-full px-2 py-1 text-[10px] font-semibold ${user.isBlocked ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700"}`}>{user.isBlocked ? "Blocked" : "Active"}</span></td>
          <td className="px-5 py-4 text-sm text-slate-500">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</td>
          <td className="px-5 py-4 text-right"><BlockButton user={user} busy={updatingUserId === user._id} onClick={onToggleBlock}/></td>
        </tr>)}</tbody></table></div>
      </>}
    </div>
  </section>;
}
