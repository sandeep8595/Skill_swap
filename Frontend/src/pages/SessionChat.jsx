import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Send,
  Video,
  Loader2,
  ExternalLink,
  MessageSquare,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";

// Temporary testing messages (jab tak backend /api/message connect na ho)


// Simple helper: message ke andar agar koi link hai toh use clickable bana dega
function renderMessageText(text) {
  if (!text) return null;
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, idx) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 underline decoration-indigo-300/70 underline-offset-2 font-medium hover:text-indigo-200 break-all"
        >
          {part}
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function formatTime(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function SessionChat() {
  const { swapId } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  
  // Backend se messages fetch + har 2.5 second mein auto-refresh (polling)
  useEffect(() => {
    if (!swapId) return;

    let isMounted = true;

    const fetchMessages = async (isFirstLoad = false) => {
      if (isFirstLoad) setLoading(true);
      try {
        const res = await api.get(`/message/${swapId}`);
        const incoming = res.data?.messages;

        if (isMounted && Array.isArray(incoming)) {
          setMessages((prev) => {
            // Agar koi naya message nahi aaya, toh state update mat karo
            // (isse page baar-baar bottom par scroll nahi hoga aur flicker nahi hoga)
            const lastPrevId = prev[prev.length - 1]?._id;
            const lastNextId = incoming[incoming.length - 1]?._id;
            if (prev.length === incoming.length && lastPrevId === lastNextId) {
              return prev;
            }
            return incoming;
          });
        }
      } catch (err) {
        if (isFirstLoad) {
          console.log("Error fetching messages:", err);
        }
      } finally {
        if (isFirstLoad && isMounted) setLoading(false);
      }
    };

    // 1. Page khulte hi pehli baar loader ke saath fetch karo
    fetchMessages(true);

    // 2. Har 2.5 second mein background mein check karo (bina loader ke)
    const interval = setInterval(() => {
      fetchMessages(false);
    }, 2500);

    // 3. Page band hone ya swapId badalne par interval rok do
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [swapId]);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    setSending(true);
    setError("");

    const tempMessage = {
      _id: `temp_${Date.now()}`,
      sender: "me",
      senderName: "You",
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    try {
      // Backend path match karo (e.g., POST /api/message/:swapId ya /api/message/send)
      const res = await api.post(`/message/${swapId}`, { text: trimmed });
      const savedMsg = res.data?.chatMessage || tempMessage;
      setMessages((prev) => [...prev, savedMsg]);
      setText("");
    } catch (err) {
      // Fallback: jab tak backend route connect na ho, UI mein turant dikh jaye
      setMessages((prev) => [...prev, tempMessage]);
      setText("");
      setError("Note: Backend /api/message connect hone par ye message DB mein save hoga.");
    } finally {
      setSending(false);
    }
  };

  const insertMeetingTemplate = () => {
    setText((prev) =>
      prev
        ? `${prev} https://meet.google.com/`
        : "Join our skill swap session here: https://meet.google.com/"
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 mb-4 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/my-swaps"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-950/70 text-slate-300 transition hover:text-white hover:border-slate-500"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white">
              <MessageSquare className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-semibold text-white truncate">
                Session Chat
              </h1>
              <p className="text-[11px] text-slate-400 truncate">
                Swap ID: {swapId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={insertMeetingTemplate}
            className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-3 py-2 text-xs font-medium text-indigo-200 transition hover:bg-indigo-500/25 cursor-pointer shrink-0"
          >
            <Video className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Add Meet Link</span>
          </button>
        </div>

        {/* Info / Error Notice */}
        {error && (
          <div className="mb-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-[11px] text-amber-200">
            {error}
          </div>
        )}

        {/* Messages Container */}
        <div className="flex-1 min-h-[380px] max-h-[65vh] overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:p-6 space-y-3 mb-4">
          {loading ? (
            <div className="flex items-center justify-center h-full text-slate-400 gap-2 text-sm">
              <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
              Loading messages...
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 text-sm">
              <MessageSquare className="h-8 w-8 mb-2 opacity-50" />
              <p>Abhi koi message nahi hai. Session time ya Meet link bhej kar start karo!</p>
            </div>
          ) : (
            messages.map((msg) => {

              const senderId =
                typeof msg.sender === "object" ? msg.sender?._id : msg.sender;

              const currentUserId = user?._id || user?.id;
              console.log("MSG:", msg.text, "| senderId:", senderId, "| currentUserId:", currentUserId);
              const isMe =
                msg.sender === "me" ||
                (senderId && currentUserId && String(senderId) === String(currentUserId));
              return (
                <div
                  key={msg._id}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] sm:max-w-[70%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${isMe
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm"
                      : "bg-slate-800/90 text-slate-100 border border-slate-700/70 rounded-bl-sm"
                      }`}
                  >
                    <div className="break-words">{renderMessageText(msg.text)}</div>
                    <p
                      className={`mt-1 text-[10px] text-right ${isMe ? "text-indigo-200/80" : "text-slate-400"
                        }`}
                    >
                      {formatTime(msg.createdAt)}
                    </p>
                  </div>
                </div>
              );
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Message Input Bar */}
        <form
          onSubmit={handleSend}
          className="flex items-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-900/80 p-2.5"
        >
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Message ya Zoom / Google Meet link likho..."
            className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={sending || !text.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50 cursor-pointer shrink-0"
          >
            {sending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Send</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}