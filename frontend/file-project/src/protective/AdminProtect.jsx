import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { LoaderCircle, ShieldCheck } from "lucide-react";
import { authContext } from "../authentication/authcontect.jsx";

export default function AdminProtect({ children }) {
  const { user, authLoading } = useContext(authContext);

  if (authLoading) {
    return <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-600 shadow-sm">
        <LoaderCircle className="animate-spin text-blue-600" size={19} />
        Checking administrator access…
      </div>
    </main>;
  }

  if (!user) return <Navigate to="/admin_login" replace />;
  if (user.data?.role !== "admin") return <Navigate to="/admin_login" replace />;

  return <>{children}</>;
}
