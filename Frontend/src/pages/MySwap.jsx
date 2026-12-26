import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeftRight,
  Inbox,
  Send,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Clock,
  Loader2,
  Sparkles,
  BookOpen,
} from "lucide-react";
import api from "../api/axios.js";

// Temporary testing data (jab tak backend /api/swap routes match na hon)
const DUMMY_SWAPS = {
  incoming: [
    {
      _id: "swap_101",
      sender: { name: "Sarah Khan", username: "sarah_ui" },
      type: "swap",
      skillOffered: "Figma",
      skillWanted: "React",
      message: "Hi! Weekend par 1 hour Zoom session kar sakte hain?",
      status: "pending",
    },
  ],
  sent: [
    {
      _id: "swap_102",
      receiver: { name: "Rohit Verma", username: "rohit_java" },
      type: "learn",
      skillOffered: "",
      skillWanted: "DSA in Java",
      message: "Bhai recursion aur DP mein thoda help chahiye tha.",
      status: "pending",
    },
  ],
  accepted: [
    {
      _id: "swap_103",
      partner: { name: "Peter Parker", username: "peter_dev" },
      type: "swap",
      skillOffered: "Java",
      skillWanted: "Node.js",
      message: "Done! Shaam 7 baje milte hain.",
      status: "accepted",
    },
  ],
};

const TABS = [
  { id: "incoming", label: "Incoming", icon: Inbox },
  { id: "sent", label: "Sent", icon: Send },
  { id: "accepted", label: "Accepted", icon: CheckCircle2 },
];

export default function MySwaps() {
  const [activeTab, setActiveTab] = useState("incoming");
  const [swaps, setSwaps] = useState(DUMMY_SWAPS);
  const [loading, setLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const fetchSwaps = async () => {
      setLoading(true);
      try {
        const res = await api.get("/swap/my-requests");
        const sentList = res.data?.sentRequests || [];
        const receivedList = res.data?.receivedRequests || [];

        const incoming = receivedList.filter((item) => item.status === "pending");
        const sent = sentList.filter((item) => item.status !== "accepted");
        const accepted = [
          ...receivedList
            .filter((item) => item.status === "accepted")
            .map((item) => ({ ...item, partner: item.sender })),
          ...sentList
            .filter((item) => item.status === "accepted")
            .map((item) => ({ ...item, partner: item.receiver })),
        ];

        setSwaps({ incoming, sent, accepted });
      } catch (err) {
        console.error("Error fetching swaps:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSwaps();
  }, []);

  const handleUpdateStatus = async (swapId, status) => {
    setActionLoadingId(swapId);
    setFeedback("");
    try {
      // Backend path match karo (e.g., PATCH /api/swap/:id)
      await api.patch(`/swap/${swapId}/status`, { status });

      setSwaps((prev) => {
        const target = prev.incoming.find((item) => item._id === swapId);
        const remainingIncoming = prev.incoming.filter(
          (item) => item._id !== swapId
        );

        if (status === "accepted" && target) {
          return {
            ...prev,
            incoming: remainingIncoming,
            accepted: [
              { ...target, partner: target.sender, status: "accepted" },
              ...prev.accepted,
            ],
          };
        }

        return {
          ...prev,
          incoming: remainingIncoming,
        };
      });

      setFeedback(
        status === "accepted"
          ? "Request accept ho gayi! Accepted tab mein jaake chat start karo."
          : "Request reject kar di gayi."
      );
    } catch (err) {
      setFeedback(
        err.response?.data?.message || "Status update karne mein error aaya."
      );
    } finally {
      setActionLoadingId(null);
    }
  };

  const currentList = swaps[activeTab] || [];

  const getStatusBadge = (status) => {
    if (status === "accepted") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
          <CheckCircle2 className="h-3 w-3" /> Accepted
        </span>
      );
    }
    if (status === "rejected") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 border border-red-500/30 px-2.5 py-0.5 text-[11px] font-medium text-red-300">
          <XCircle className="h-3 w-3" /> Rejected
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
        <Clock className="h-3 w-3" /> Pending
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">
            Manage Sessions
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            My{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Swaps
            </span>
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Incoming requests accept/reject karo aur accepted partners ke saath chat shuru karo.
          </p>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div className="mb-5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs text-indigo-200">
            {feedback}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-800 pb-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const count = swaps[tab.id]?.length || 0;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setFeedback("");
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                    : "bg-slate-900/70 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex items-center justify-center py-14 text-slate-400 gap-2 text-sm">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
            Loading swaps...
          </div>
        ) : currentList.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center">
            <ArrowLeftRight className="h-8 w-8 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-300 font-medium text-sm">
              Is tab mein abhi koi swap request nahi hai.
            </p>
            <Link
              to="/explore"
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition"
            >
              Explore Skills
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {currentList.map((swap) => {
              const person =
                activeTab === "incoming"
                  ? swap.sender
                  : activeTab === "sent"
                  ? swap.receiver
                  : swap.partner || swap.sender || swap.receiver;

              const isActionLoading = actionLoadingId === swap._id;

              return (
                <div
                  key={swap._id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-indigo-500/40"
                >
                  <div>
                    {/* Top Row: User + Status */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                          {person?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div className="min-w-0">
                          <h2 className="text-sm font-semibold text-white truncate">
                            {person?.name || "Unknown User"}
                          </h2>
                          <p className="text-xs text-slate-400 truncate">
                            @{person?.username || "user"}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(swap.status)}
                    </div>

                    {/* Skills Exchange Summary */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {swap.skillOffered && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-1 text-xs text-indigo-200">
                          <Sparkles className="h-3 w-3" />
                          Offers: {swap.skillOffered}
                        </span>
                      )}
                      {(swap.skillRequested || swap.skillWanted) && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-purple-500/15 border border-purple-500/30 px-2.5 py-1 text-xs text-purple-200">
                          <BookOpen className="h-3 w-3" />
                          Wants: {swap.skillRequested || swap.skillWanted}
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    {swap.message && (
                      <p className="text-xs text-slate-300 bg-slate-950/60 border border-slate-800/80 rounded-xl px-3 py-2.5 mb-4">
                        {swap.message}
                      </p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 border-t border-slate-800/80">
                    {activeTab === "incoming" && (
                      <div className="flex gap-2.5">
                        <button
                          onClick={() =>
                            handleUpdateStatus(swap._id, "accepted")
                          }
                          disabled={isActionLoading}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60 cursor-pointer"
                        >
                          {isActionLoading ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          )}
                          Accept
                        </button>
                        <button
                          onClick={() =>
                            handleUpdateStatus(swap._id, "rejected")
                          }
                          disabled={isActionLoading}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/10 py-2 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 disabled:opacity-60 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    )}

                    {activeTab === "sent" && (
                      <p className="text-[11px] text-slate-400 text-center py-1">
                        Response ka wait kar rahe hain...
                      </p>
                    )}

                    {activeTab === "accepted" && (
                      <Link
                        to={`/chat/${swap._id}`}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2 text-xs font-semibold text-white transition hover:from-indigo-500 hover:to-purple-500"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        Open Chat & Share Link
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}