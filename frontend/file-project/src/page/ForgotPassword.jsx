import { useState } from "react";
import { ArrowLeft, CheckCircle2, KeyRound, Mail, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { requestPasswordOtp, resetPassword, verifyPasswordOtp } from "../authentication/api.control";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const run = async (action, next) => {
    setError("");
    setLoading(true);
    try { await action(); next?.(); }
    catch (err) { setError(err.response?.data?.message || err.response?.data?.text || err.message || "Something went wrong. Please try again."); }
    finally { setLoading(false); }
  };

  const submit = (event) => {
    event.preventDefault();
    if (step === 1) return run(() => requestPasswordOtp(email.trim()), () => setStep(2));
    if (step === 2) return run(async () => {
      const result = await verifyPasswordOtp({ email: email.trim(), otp: otp.trim() });
      setResetToken(result.resetToken);
    }, () => setStep(3));
    if (newPassword.length < 6) return setError("Use at least 6 characters for your password.");
    if (newPassword !== confirmPassword) return setError("Your passwords do not match.");
    return run(() => resetPassword({ email: email.trim(), newPassword, confirmPassword, resetToken }), () => navigate("/login", { replace: true }));
  };

  const title = ["Reset your password", "Check your email", "Choose a new password"][step - 1];
  const description = ["Enter the email address linked to your account.", "Enter the five digit code we sent to your inbox.", "Create a new password for your account."][step - 1];

  return <main className="flex min-h-screen items-center justify-center bg-[#09090b] px-5 py-12 text-zinc-100">
    <section className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/70 p-7 shadow-2xl sm:p-9">
      <Link to="/login" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><ArrowLeft size={16}/> Back to sign in</Link>
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-zinc-950">{step === 1 ? <Mail/> : step === 2 ? <ShieldCheck/> : <KeyRound/>}</div>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-zinc-400">{description}</p>
      <div className="my-6 flex gap-2" aria-label={`Step ${step} of 3`}>{[1,2,3].map((n)=><span key={n} className={`h-1 flex-1 rounded-full ${n <= step ? "bg-white" : "bg-zinc-800"}`}/>)}</div>
      <form className="space-y-4" onSubmit={submit}>
        {step === 1 && <label className="block text-xs font-medium text-zinc-400">Email address<input autoFocus required type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-3 text-sm text-white outline-none focus:border-zinc-500"/></label>}
        {step === 2 && <><label className="block text-xs font-medium text-zinc-400">Verification code<input autoFocus required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} value={otp} onChange={(e)=>setOtp(e.target.value.replace(/\D/g,""))} placeholder="5 digit code" className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-3 text-center text-lg tracking-[0.35em] text-white outline-none focus:border-zinc-500"/></label><button type="button" onClick={()=>run(()=>requestPasswordOtp(email.trim()))} disabled={loading} className="text-xs text-zinc-300 underline underline-offset-4 disabled:opacity-50">Resend code</button></>}
        {step === 3 && <><label className="block text-xs font-medium text-zinc-400">New password<input autoFocus required minLength={6} type="password" autoComplete="new-password" value={newPassword} onChange={(e)=>setNewPassword(e.target.value)} placeholder="At least 6 characters" className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-3 text-sm text-white outline-none focus:border-zinc-500"/></label><label className="block text-xs font-medium text-zinc-400">Confirm password<input required minLength={6} type="password" autoComplete="new-password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="Re-enter your password" className="mt-2 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-3 text-sm text-white outline-none focus:border-zinc-500"/></label></>}
        {error && <p role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2.5 text-sm text-red-300">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-zinc-100 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white disabled:opacity-60">{loading ? "Please wait…" : step === 1 ? "Send verification code" : step === 2 ? "Verify code" : "Update password"}</button>
      </form>
      {step === 3 && <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-500"><CheckCircle2 size={14}/> Verification complete</p>}
    </section>
  </main>;
}
