import { useState, useContext } from "react";
import {
  Mail,
  Pencil,
  Trash2,
  ShieldCheck,
  User,
  AlertTriangle,
  IdCard,
  CheckCircle2,
} from "lucide-react";
import { authContext } from "../authentication/authcontect.jsx";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../authentication/hookcontroll.js";

const Profile = () => {
  const { user } = useContext(authContext);
  const navigate = useNavigate();
  const { deleteUserProfile } = useAuth();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  async function handleDeleteProfile() {
    try {
      setIsDeleting(true);
      const removeAccount = await deleteUserProfile();

      if (removeAccount) {
        navigate("/login");
      }
      return;
    } catch (error) {
      console.error("Failed to delete profile:", error);
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  }

  const userData = user?.data;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 text-zinc-100">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-zinc-800/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Profile
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Manage your personal details and account settings.
          </p>
        </div>

        <Link
          to="/dashboard/update-profile"
          className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white sm:text-sm"
        >
          <Pencil size={14} />
          <span>Edit profile</span>
        </Link>
      </div>

      {/* Account Overview Card */}
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60">
        <div className="flex flex-col items-center gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="h-20 w-20 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 sm:h-24 sm:w-24">
              {userData?.profileImage ? (
                <img
                  src={userData.profileImage}
                  alt={userData?.name || "Profile"}
                  className="h-full w-full object-cover"
                  onError={(event) => { event.currentTarget.style.display = "none"; }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-zinc-500">
                  <User size={32} />
                </div>
              )}
            </div>
            <span
              className="absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-[#09090b] bg-emerald-500"
              title="Active"
            />
          </div>

          {/* Identity */}
          <div className="min-w-0 flex-1 space-y-1.5 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <h2 className="break-words text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {userData?.name || "User Name"}
              </h2>
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                <CheckCircle2 size={11} />
                Verified
              </span>
            </div>

            <p className="flex items-center justify-center gap-2 break-all text-sm text-zinc-400 sm:justify-start">
              <Mail size={14} className="shrink-0 text-zinc-500" />
              <span>{userData?.email || "user@example.com"}</span>
            </p>
          </div>
        </div>

        {/* Account Details Grid */}
        <div className="grid gap-px border-t border-zinc-800/80 bg-zinc-800/80 sm:grid-cols-2">
          <div className="flex items-center gap-3.5 bg-zinc-950/80 px-6 py-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300">
              <IdCard size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-zinc-500">Account ID</p>
              <p className="truncate font-mono text-xs text-zinc-200">
                {userData?._id || "Not available"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-zinc-950/80 px-6 py-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300">
              <ShieldCheck size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-zinc-500">Security</p>
              <p className="truncate text-xs font-medium text-zinc-200">
                Password protected
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl border border-red-500/20 bg-red-500/[0.04] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-400">
              <AlertTriangle size={16} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-400">
                Delete account
              </h3>
              <p className="mt-1 max-w-lg text-xs leading-relaxed text-zinc-400">
                Permanently remove your profile, saved resume analyses, scores,
                and preparation history. This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-medium text-red-300 transition-colors hover:bg-red-600 hover:text-white"
          >
            <Trash2 size={14} />
            <span>Delete account</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="w-full max-w-md space-y-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6 shadow-2xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-400">
              <AlertTriangle size={18} />
            </div>

            <div>
              <h3
                id="delete-modal-title"
                className="text-base font-semibold text-white"
              >
                Delete your account?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                All data registered under{" "}
                <span className="break-all font-medium text-zinc-200">
                  {userData?.email}
                </span>{" "}
                will be permanently erased.
              </p>
            </div>

            <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white sm:w-auto"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteProfile}
                className="inline-flex w-full items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isDeleting ? "Deleting..." : "Confirm delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
