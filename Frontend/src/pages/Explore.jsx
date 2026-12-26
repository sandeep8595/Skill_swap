import { useEffect, useState } from "react";
import {
  Search,
  ArrowLeftRight,
  MapPin,
  Sparkles,
  X,
  Send,
  Loader2,
  BookOpen,
} from "lucide-react";
import api from "../api/axios.js";

// Temporary testing data (jab tak backend /users route connect na ho)
const DUMMY_USERS = [
  {
    _id: "1",
    name: "Peter Parker",
    username: "peter_dev",
    location: "Delhi",
    skillsOffered: ["React", "Node.js", "JavaScript"],
    skillsWanted: ["UI/UX Design", "Figma"],
    bio: "Full-stack developer building MERN apps and open to weekend swaps.",
  },
  {
    _id: "2",
    name: "Sarah Khan",
    username: "sarah_ui",
    location: "Lucknow",
    skillsOffered: ["UI/UX Design", "Figma", "CSS"],
    skillsWanted: ["React", "Java"],
    bio: "Product designer learning frontend development from scratch.",
  },
  {
    _id: "3",
    name: "Rohit Verma",
    username: "rohit_java",
    location: "Noida",
    skillsOffered: ["Java", "DSA", "Spring Boot"],
    skillsWanted: ["MongoDB", "Express.js"],
    bio: "Preparing for placements and happy to help with DSA in Java.",
  },
];

export default function Explore() {
  const [users, setUsers] = useState(DUMMY_USERS);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Request Modal state
  const [selectedUser, setSelectedUser] = useState(null);
  const [requestType, setRequestType] = useState("swap"); // "swap" | "learn"
  const [skillToOffer, setSkillToOffer] = useState("");
  const [skillToLearn, setSkillToLearn] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  // Backend se users fetch karne ke liye (route ready hone par uncomment karo)
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await api.get("/user/explore");
        if (res.data?.users?.length) {
          setUsers(res.data.users);
        }
      } catch (err) {
        // Backend route abhi ready na ho toh DUMMY_USERS dikhte rahenge
        console.log("Using dummy users until /users API is ready");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // Search filter (name, username, ya skills ke basis par)
  const filteredUsers = users.filter((u) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    const inName = u.name?.toLowerCase().includes(q);
    const inUsername = u.username?.toLowerCase().includes(q);
    const inOffered = u.skillsOffered?.some((s) => s.toLowerCase().includes(q));
    const inWanted = u.skillsWanted?.some((s) => s.toLowerCase().includes(q));
    return inName || inUsername || inOffered || inWanted;
  });

  const openModal = (user, type) => {
    setSelectedUser(user);
    setRequestType(type);
    setSkillToOffer("");
    setSkillToLearn(user.skillsOffered?.[0] || "");
    setMessage("");
    setFeedback("");
  };

  const closeModal = () => {
    setSelectedUser(null);
    setFeedback("");
  };

  const handleSendRequest = async (e) => {
    e.preventDefault();
    setSending(true);
    setFeedback("");

    const payload = {
      receiver: selectedUser._id,
      type: requestType,
      skillOffered: requestType === "swap" ? skillToOffer.trim() : "",
      skillRequested: skillToLearn.trim(),
      message: message.trim(),
    };

    try {
      console.log("paylosd", payload)
      await api.post("/swap/send", payload);
      setFeedback("Request bhej di gayi! My Swaps mein track kar sakte ho.");
      setTimeout(() => closeModal(), 1200);
    } catch (err) {
      setFeedback(
        err.response?.data?.message || "Request bhejne mein error aaya."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
              Discover Peers
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Explore{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Skills
              </span>
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Skill ya naam se search karo aur apna next swap partner find karo.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search React, Java, UI/UX..."
              className="w-full rounded-xl border border-slate-700/80 bg-slate-900/80 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12 text-slate-400 gap-2 text-sm">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
            Loading peers...
          </div>
        )}

        {/* Users Grid */}
        {!loading && filteredUsers.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center">
            <p className="text-slate-400 text-sm">
              "{search}" se matching koi user nahi mila.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredUsers.map((user) => (
              <div
                key={user._id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition-all duration-300 hover:border-indigo-500/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div>
                  {/* User Top Row */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold text-white truncate">
                        {user.name}
                      </h2>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="truncate">@{user.username}</span>
                        {user.location && (
                          <span className="inline-flex items-center gap-0.5 shrink-0">
                            <MapPin className="h-3 w-3 text-slate-500" />
                            {user.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Bio */}
                  {user.bio && (
                    <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                      {user.bio}
                    </p>
                  )}

                  {/* Skills Offered */}
                  <div className="mb-3">
                    <p className="text-[11px] font-medium text-indigo-300 mb-1.5 flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> Can Teach
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {user.skillsOffered?.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-xs text-indigo-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skills Wanted */}
                  <div className="mb-5">
                    <p className="text-[11px] font-medium text-purple-300 mb-1.5 flex items-center gap-1">
                      <BookOpen className="h-3 w-3" /> Wants to Learn
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {user.skillsWanted?.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-purple-500/15 border border-purple-500/30 px-2.5 py-0.5 text-xs text-purple-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2.5 pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => openModal(user, "swap")}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500 active:scale-95 cursor-pointer"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" />
                    Propose Swap
                  </button>
                  <button
                    onClick={() => openModal(user, "learn")}
                    className="flex-1 inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-800/60 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-800 hover:border-slate-500 active:scale-95 cursor-pointer"
                  >
                    Learn Only
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Request Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl relative">
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-lg font-bold text-white">
              {requestType === "swap"
                ? `Swap Request to ${selectedUser.name}`
                : `Learn Request to ${selectedUser.name}`}
            </h2>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              {requestType === "swap"
                ? "Batao aap kaun si skill sikhaoge aur kaun si sikhna chahte ho."
                : "Beginner learn request bhejo aur session schedule karo."}
            </p>

            {feedback && (
              <div className="mb-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs text-indigo-200">
                {feedback}
              </div>
            )}

            <form onSubmit={handleSendRequest} className="space-y-3.5">
              {requestType === "swap" && (
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Skill You Will Teach
                  </label>
                  <input
                    type="text"
                    required
                    value={skillToOffer}
                    onChange={(e) => setSkillToOffer(e.target.value)}
                    placeholder="e.g., Java, DSA"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white outline-none focus:border-indigo-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Skill You Want to Learn
                </label>
                <input
                  type="text"
                  required
                  value={skillToLearn}
                  onChange={(e) => setSkillToLearn(e.target.value)}
                  placeholder="e.g., React, Figma"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Short Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi! Weekend par 1 hour Zoom session kar sakte hain?"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2 text-sm text-white outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2.5 text-sm font-semibold text-white transition hover:from-indigo-500 hover:to-purple-500 disabled:opacity-60 cursor-pointer"
              >
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}