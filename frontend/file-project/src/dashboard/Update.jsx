import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Camera, ArrowLeft, ShieldCheck, Loader2, Save } from "lucide-react";
import useAuth from "../authentication/hookcontroll.js";

const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const UpdateProfile = () => {
  const { user, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Synchronize state with incoming user data
  useEffect(() => {
    if (user?.data) {
      setName(user.data.name || "");
      setPreview(user.data.profileImage || null);
    }
  }, [user]);

  // Clean up object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (preview && preview.startsWith("blob:")) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateUserProfile({ name, profileImage });
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 text-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-6">
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft size={14} />
            <span>Back</span>
          </button>

          <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Edit Profile
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Update your display name and profile picture.
          </p>
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60"
      >
        <div className="space-y-6 p-6 sm:p-8">
          {/* Avatar Upload */}
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="relative shrink-0">
              <div className="h-20 w-20 overflow-hidden rounded-full border border-zinc-800 bg-zinc-900 sm:h-24 sm:w-24">
                <img
                  src={preview || DEFAULT_AVATAR}
                  alt="Profile preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <label
                htmlFor="profileImage"
                title="Change photo"
                className="absolute bottom-0 right-0 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 shadow-sm transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <Camera size={14} />
              </label>

              <input
                type="file"
                id="profileImage"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-zinc-200">Profile photo</p>
              <p className="text-xs text-zinc-500">
                JPG, PNG, or WEBP. Maximum file size 5 MB.
              </p>
              <label
                htmlFor="profileImage"
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                Choose image
              </label>
            </div>
          </div>

          <div className="border-t border-zinc-800/80" />

          {/* Full Name */}
          <div>
            <label
              htmlFor="update-name"
              className="mb-1.5 block text-xs font-medium text-zinc-400"
            >
              Full name
            </label>

            <div className="relative">
              <User
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                id="update-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-2.5 pl-10 pr-3.5 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 focus:border-zinc-500"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col gap-3 border-t border-zinc-800/80 bg-zinc-900/30 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <ShieldCheck size={14} className="text-zinc-400" />
            <span>Encrypted &amp; private</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white sm:flex-initial"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:flex-initial"
            >
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={14} />
                  <span>Save changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default UpdateProfile;