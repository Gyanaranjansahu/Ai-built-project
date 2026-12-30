import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../authentication/api.control";
import { authContext } from "../authentication/authcontect";
import { useContext } from "react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { refreshUser, refreshAdmin } = useContext(authContext);
  const submit = async (event) => {
    event.preventDefault(); setLoading(true); setError("");
    try {
      await login({ email: email.trim(), password });
      const [account, adminAccount] = await Promise.all([refreshUser(), refreshAdmin()]);
      if (account?.data?.role !== "admin" || !adminAccount) {
        throw new Error("This account does not have administrator access.");
      }
      navigate("/admin", { replace: true });
    } catch (err) { setError(err.response?.data?.message || err.response?.data?.text || err.message || "Unable to sign in."); }
    finally { setLoading(false); }
  };
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12"><section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9"><Link to="/" className="text-sm text-slate-500 hover:text-slate-900">← Return to site</Link><div className="mb-7 mt-7 text-center"><div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white"><ShieldCheck size={28}/></div><h1 className="text-2xl font-bold text-slate-900">Admin sign in</h1><p className="mt-2 text-sm text-slate-500">Sign in with an administrator account.</p></div><form onSubmit={submit} className="space-y-4"><label className="block text-xs font-semibold text-slate-600">Email address<span className="relative mt-2 block"><Mail size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input required type="email" autoComplete="username" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="admin@example.com" className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"/></span></label><label className="block text-xs font-semibold text-slate-600">Password<span className="relative mt-2 block"><Lock size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input required type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Your password" className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-11 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"/><button type="button" onClick={()=>setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{show ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>{error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">{error}</p>}<button disabled={loading} className="w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">{loading ? "Signing in…" : "Sign in to admin"}</button></form><p className="mt-6 text-center text-xs text-slate-400">Administrator access is verified by the server.</p></section></main>;
}
