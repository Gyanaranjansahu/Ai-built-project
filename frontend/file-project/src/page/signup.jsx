import { useState } from "react";
import {
  Eye,
  EyeOff,
  FileText,
  Upload,
  User,
  AlertCircle,
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

import useauth from "../authentication/hookcontroll";
import LoadingPage from "./loading";
import Navbar from "../components/Nav";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { loading, handleSignup } = useauth();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(file);
      setImagePreview(URL.createObjectURL(file));
      if (error) setError("");
    }
  };

  const validateForm = () => {
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return false;
    }

    if (name.trim().length <= 3) {
      setError("Name must be greater than 3 characters.");
      return false;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    const res = await handleSignup({
      name,
      email,
      password,
      profileImage,
    });

    const success = typeof res === "object" ? res.success : res;

    if (success) {
      navigate("/login");
    } else {
      setError(
        typeof res === "object" && res.message
          ? res.message
          : "Signup failed. Please try again."
      );
    }
  };

  if (loading) {
    return <LoadingPage message="Creating your account..." />;
  }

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
              Create an account
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">
              Start analyzing your resume and preparing for interviews.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Profile Image */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-400">
                Profile photo (optional)
              </label>
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-zinc-800 bg-zinc-950">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="text-zinc-500" size={18} />
                  )}
                </div>

                <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-700 bg-zinc-950/60 px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-950 hover:text-white">
                  <Upload size={14} className="shrink-0 text-zinc-400" />
                  <span className="truncate">
                    {profileImage ? profileImage.name : "Upload image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Name */}
            <div>
              <label
                htmlFor="register-name"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Full name
              </label>
              <input
                id="register-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Jane Doe"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="register-email"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Email
              </label>
              <input
                id="register-email"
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
                htmlFor="register-password"
                className="mb-1.5 block text-xs font-medium text-zinc-400"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Create a strong password"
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
              <p className="mt-1.5 text-[11px] text-zinc-500">
                Use uppercase, lowercase, a number, and a special character.
              </p>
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
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-zinc-200 transition-colors hover:text-white"
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;