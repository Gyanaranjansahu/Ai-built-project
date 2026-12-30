import { useState } from "react";
import { Eye, EyeOff, FileText, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import useauth from "../authentication/hookcontroll";
import Navbar from "../components/Nav";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { handleLogin, loading } = useauth();

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    const res = await handleLogin({
      email,
      password,
    });

    if (res) {
      setEmail("");
      setPassword("");
      navigate("/analyze");
    } else {
      setError(res?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 antialiased selection:bg-zinc-800 selection:text-white">
      <Navbar />

      <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-16">
        {/* Subtle architectural dot pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(#52525b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 60% 50% at 50% 45%, #000 25%, transparent 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900/50 p-7 shadow-2xl shadow-black/50 sm:p-8">
          {/* Header */}
          <div className="mb-7">
            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 text-white"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100">
                <FileText size={16} strokeWidth={2} />
              </div>
              <span className="text-base font-semibold tracking-tight">
                Resume<span className="text-zinc-400">AI</span>
              </span>
            </Link>

            <h1 className="text-2xl font-semibold tracking-tight text-white">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              Sign in to continue analyzing your resume and prep plans.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 pr-10 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
              >
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-lg bg-zinc-100 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-4 text-right"><Link to="/forgot-password" className="text-xs text-zinc-400 hover:text-white">Forgot password?</Link></div>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-zinc-200 transition-colors hover:text-white"
            >
              Create account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default Login;
