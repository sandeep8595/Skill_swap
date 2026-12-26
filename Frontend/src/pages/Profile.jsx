import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  AtSign,
  Mail,
  MapPin,
  Sparkles,
  BookOpen,
  Save,
  LogOut,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import api from "../api/axios.js";

// Temporary fallback data (jab tak backend GET /api/user/profile connect na ho)
const DUMMY_PROFILE = {
  _id: "me_1",
  name: "Sandeep Gupta",
  username: "sandeep_dev",
  email: "sandeep@example.com",
  location: "Lucknow",
  bio: "Full-stack developer building MERN apps and practicing DSA in Java.",
  skillsOffered: ["Java", "React", "Node.js"],
  skillsWanted: ["UI/UX Design", "System Design"],
};

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(DUMMY_PROFILE);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  // Backend se logged-in user ki profile fetch karne ke liye
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        // Apne userRoutes.js ke exact route path ke hisaab se adjust kar lena
        const res = await api.get("/user/profile");
        const userData = res.data?.user || res.data?.userData;
        if (userData) {
          setProfile(userData);
        }
      } catch (err) {
        console.log("Using dummy profile until GET /api/user/profile is ready");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", text: "" });

    const data = new FormData(e.target);
    const name = data.get("name")?.toString().trim() || "";
    const location = data.get("location")?.toString().trim() || "";
    const bio = data.get("bio")?.toString().trim() || "";
    const skillsOfferedRaw = data.get("skillsOffered")?.toString() || "";
    const skillsWantedRaw = data.get("skillsWanted")?.toString() || "";

    if (!name) {
      return setFeedback({ type: "error", text: "Naam khaali nahi ho sakta." });
    }

    const payload = {
      name,
      location,
      bio,
      skillsOffered: skillsOfferedRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      skillsWanted: skillsWantedRaw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    setSaving(true);
    try {
      // Apne backend route path/method (PUT ya PATCH) ke hisaab se adjust kar lena
      const res = await api.put("/user/profile", payload);
      const updated = res.data?.user || res.data?.userData || { ...profile, ...payload };
      setProfile(updated);
      setFeedback({ type: "success", text: "Profile successfully update ho gayi!" });
    } catch (err) {
      // Backend ready na hone par local UI update dikhane ke liye fallback
      setProfile((prev) => ({ ...prev, ...payload }));
      setFeedback({
        type: "info",
        text: "UI update ho gaya! Backend PUT /api/user/profile connect hone par DB mein save hoga.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await api.post("/auth/logout");
    } catch (err) {
      console.log("Logout API error or not implemented yet");
    } finally {
      setLoggingOut(false);
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
              Account Settings
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              My{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Profile
              </span>
            </h1>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 disabled:opacity-60 cursor-pointer self-start sm:self-auto"
          >
            {loggingOut ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <LogOut className="h-3.5 w-3.5" />
            )}
            Log Out
          </button>
        </div>

        {/* Profile Summary Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="h-16 w-16 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-indigo-500/25">
            {profile.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-white truncate">{profile.name}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1">
                <AtSign className="h-3.5 w-3.5 text-slate-500" />
                {profile.username}
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-slate-500" />
                {profile.email}
              </span>
              {profile.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" />
                  {profile.location}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback.text && (
          <div
            className={`mb-5 rounded-xl border px-4 py-2.5 text-xs flex items-center gap-2 ${
              feedback.type === "success"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                : feedback.type === "error"
                ? "border-red-500/30 bg-red-500/10 text-red-300"
                : "border-indigo-500/30 bg-indigo-500/10 text-indigo-200"
            }`}
          >
            {feedback.type === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
            {feedback.text}
          </div>
        )}

        {/* Edit Form */}
        {loading ? (
          <div className="flex items-center justify-center py-12 text-slate-400 gap-2 text-sm">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
            Loading profile...
          </div>
        ) : (
          <form
            key={profile._id || profile.username}
            onSubmit={handleSave}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    name="name"
                    required
                    defaultValue={profile.name || ""}
                    placeholder="Apna naam"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    name="location"
                    defaultValue={profile.location || ""}
                    placeholder="e.g., Lucknow, Delhi"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Bio
              </label>
              <textarea
                name="bio"
                rows={3}
                defaultValue={profile.bio || ""}
                placeholder="Apne baare mein aur learning goals ke baare mein likho..."
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-none"
              />
            </div>

            {/* Skills Offered */}
            <div>
              <label className="block text-xs font-medium text-indigo-300 mb-1.5 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                Skills You Can Teach
                <span className="text-slate-500 font-normal">(comma se alag karein)</span>
              </label>
              <input
                type="text"
                name="skillsOffered"
                defaultValue={profile.skillsOffered?.join(", ") || ""}
                placeholder="e.g., Java, React, Node.js"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2.5 px-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Skills Wanted */}
            <div>
              <label className="block text-xs font-medium text-purple-300 mb-1.5 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />
                Skills You Want to Learn
                <span className="text-slate-500 font-normal">(comma se alag karein)</span>
              </label>
              <input
                type="text"
                name="skillsWanted"
                defaultValue={profile.skillsWanted?.join(", ") || ""}
                placeholder="e.g., UI/UX Design, Figma"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2.5 px-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {/* Save Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:from-indigo-500 hover:to-purple-500 active:scale-[0.98] disabled:opacity-60 cursor-pointer"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}