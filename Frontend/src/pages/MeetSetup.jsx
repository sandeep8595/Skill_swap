import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Video,
  Send,
  CheckCircle2,
  MessageSquare,
  Link2,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Laptop,
  Smartphone,
  Languages,
} from "lucide-react";

const content = {
  en: {
    badge: "Google Meet Setup Guide",
    heading: "How to Start a Live Video Session?",
    subheading:
      "For a safe and smooth learning experience on Skill Swop, a swap request must be accepted first. Once accepted, you can easily share a Google Meet link and start your live session.",
    ruleLabel: "Important rule:",
    ruleText:
      "You cannot join a Meet until the other user accepts your swap request. The chat and video call link options unlock only after the request is accepted.",
    stepPrefix: "STEP",
    steps: [
      {
        step: "01",
        icon: Send,
        title: "Send a Swap Request First",
        desc: "Go to the Explore page and send a swap request to a user whose skill matches what you want to learn. Until they accept, chat and Meet sessions stay locked.",
      },
      {
        step: "02",
        icon: CheckCircle2,
        title: "Wait for Request Acceptance",
        desc: "As soon as the other user accepts your request, the swap appears in the Accepted tab of My Swaps and your private Session Chat opens up.",
      },
      {
        step: "03",
        icon: MessageSquare,
        title: "Share the Meet Link in Chat",
        desc: "Open Session Chat, create a Google Meet link, paste it, and send. Both of you can tap the clickable link to connect on a live video call.",
      },
    ],
    createTitle: "How to create and use a Google Meet link?",
    createSubtitle:
      "Generate a free meeting link in under a minute and connect right away.",
    createBtn: "Create Instant Meet",
    howToCreate: [
      {
        title: "Open Google Meet",
        desc: "Visit meet.google.com/new in your browser (or open the Google Meet app on your phone and tap New).",
      },
      {
        title: "Start an Instant Meeting",
        desc: "Select New meeting → Start an instant meeting. A unique link (like meet.google.com/abc-defg-hij) will be generated on your screen.",
      },
      {
        title: "Copy & Paste the Link in Chat",
        desc: "Copy the link and send it in Skill Swop Session Chat. (You can also use the 'Add Meet Link' button at the top of the chat.)",
      },
      {
        title: "Admit & Start Learning",
        desc: "When your swap partner clicks the link, an 'Admit' prompt will appear on your screen. Allow them to start your video call and screen sharing.",
      },
    ],
    laptopLabel: "On Laptop:",
    laptopTip:
      "Use a browser for screen sharing — it is great for showing code or notes directly.",
    phoneLabel: "On Phone:",
    phoneTip:
      "Keep the Google Meet app installed so tapping the link in chat opens the call immediately.",
    ctaSwaps: "Go to My Swaps",
    ctaExplore: "Explore Skills",
  },

  hi: {
    badge: "Google Meet सेटअप गाइड",
    heading: "लाइव वीडियो सेशन कैसे शुरू करें?",
    subheading:
      "Skill Swop पर सेफ और स्मूद लर्निंग के लिए पहले स्वैप रिक्वेस्ट एक्सेप्ट होना ज़रूरी है। उसके बाद आप आसानी से Google Meet लिंक शेयर करके लाइव क्लास या डाउट सेशन कर सकते हैं।",
    ruleLabel: "ज़रूरी नियम:",
    ruleText:
      "जब तक सामने वाला यूज़र आपकी स्वैप रिक्वेस्ट एक्सेप्ट नहीं करता, तब तक आप Meet जॉइन नहीं कर सकते। रिक्वेस्ट एक्सेप्ट होने के बाद ही चैट और वीडियो कॉल लिंक शेयर करने का ऑप्शन काम करेगा।",
    stepPrefix: "स्टेप",
    steps: [
      {
        step: "01",
        icon: Send,
        title: "पहले स्वैप रिक्वेस्ट भेजें",
        desc: "Explore पेज पर जाकर अपनी पसंद की स्किल वाले यूज़र को स्वैप रिक्वेस्ट भेजें। जब तक सामने वाला रिक्वेस्ट एक्सेप्ट नहीं करता, तब तक चैट या Meet सेशन शुरू नहीं हो सकता।",
      },
      {
        step: "02",
        icon: CheckCircle2,
        title: "रिक्वेस्ट एक्सेप्ट होने का इंतज़ार करें",
        desc: "जैसे ही सामने वाला यूज़र आपकी रिक्वेस्ट एक्सेप्ट करेगा, वह स्वैप आपके My Swaps सेक्शन के Accepted टैब में दिखने लगेगा और प्राइवेट चैट खुल जाएगी।",
      },
      {
        step: "03",
        icon: MessageSquare,
        title: "Session Chat में Meet लिंक भेजें",
        desc: "अब Session Chat खोलें, Google Meet का लिंक बनाकर पेस्ट करें और सेंड कर दें। क्लिकेबल लिंक पर टैप करके दोनों लोग सीधे लाइव वीडियो कॉल पर जुड़ सकते हैं।",
      },
    ],
    createTitle: "Google Meet लिंक कैसे बनेगा और कैसे काम करेगा?",
    createSubtitle:
      "सिर्फ 1 मिनट में अपना फ्री मीटिंग लिंक बनाएं और कनेक्ट हो जाएं।",
    createBtn: "नया Meet बनाएं",
    howToCreate: [
      {
        title: "Google Meet खोलें",
        desc: "ब्राउज़र में meet.google.com/new खोलें (या फ़ोन पर Google Meet ऐप खोलकर New पर टैप करें)।",
      },
      {
        title: "इंस्टेंट मीटिंग शुरू करें",
        desc: "New meeting → Start an instant meeting चुनें। स्क्रीन पर एक यूनिक लिंक (जैसे meet.google.com/abc-defg-hij) बन जाएगा।",
      },
      {
        title: "लिंक कॉपी करके चैट में पेस्ट करें",
        desc: "लिंक कॉपी करें और Skill Swop के Session Chat में भेज दें। (चैट के ऊपर 'Add Meet Link' बटन से भी टेम्पलेट डाल सकते हैं।)",
      },
      {
        title: "Admit करें और कॉल शुरू",
        desc: "जब आपका स्वैप पार्टनर लिंक पर क्लिक करेगा, आपकी स्क्रीन पर 'Admit' का ऑप्शन आएगा। Allow करते ही वीडियो कॉल और स्क्रीन शेयरिंग शुरू हो जाएगी।",
      },
    ],
    laptopLabel: "लैपटॉप पर:",
    laptopTip:
      "स्क्रीन शेयर करने के लिए ब्राउज़र बेस्ट है — कोडिंग या नोट्स सीधे दिखा सकते हैं।",
    phoneLabel: "फ़ोन पर:",
    phoneTip:
      "Google Meet ऐप इंस्टॉल रखें ताकि चैट के लिंक पर टैप करते ही कॉल तुरंत खुल जाए।",
    ctaSwaps: "My Swaps पर जाएं",
    ctaExplore: "Explore Skills",
  },
};

export default function MeetSetup() {
  const [lang, setLang] = useState("en");
  const t = content[lang];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-12 text-slate-100 sm:px-6 lg:px-8">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Language Toggle */}
        <div className="mb-6 flex justify-end">
          <div className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1 backdrop-blur-md">
            <Languages className="ml-2 mr-1 h-4 w-4 text-slate-400" />
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                lang === "en"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                lang === "hi"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
            <Video className="h-3.5 w-3.5" />
            {t.badge}
          </div>
          <h1 className="bg-gradient-to-r from-white via-indigo-100 to-purple-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            {t.heading}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {t.subheading}
          </p>
        </div>

        {/* Important Rule Callout */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-100">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <p className="leading-relaxed">
            <span className="font-semibold text-amber-300">{t.ruleLabel}</span>{" "}
            {t.ruleText}
          </p>
        </div>

        {/* Step-by-Step Swap to Meet Flow */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.steps.map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 backdrop-blur-md transition hover:border-indigo-500/40"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold tracking-widest text-slate-500">
                  {t.stepPrefix} {step}
                </span>
              </div>
              <h2 className="text-base font-semibold text-white">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* How to Create Meet Link Section */}
        <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-white">
                <Link2 className="h-5 w-5 text-indigo-400" />
                {t.createTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{t.createSubtitle}</p>
            </div>

            <a
              href="https://meet.google.com/new"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-indigo-500 hover:to-purple-500 active:scale-95 sm:text-sm"
            >
              {t.createBtn}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.howToCreate.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-3.5 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold text-indigo-300">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Device Tips */}
          <div className="mt-6 grid gap-3 border-t border-slate-800 pt-5 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 text-xs text-slate-400 sm:text-sm">
              <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
              <span>
                <strong className="text-slate-200">{t.laptopLabel}</strong>{" "}
                {t.laptopTip}
              </span>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-slate-400 sm:text-sm">
              <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
              <span>
                <strong className="text-slate-200">{t.phoneLabel}</strong>{" "}
                {t.phoneTip}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/myswap"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-95 sm:w-auto"
          >
            {t.ctaSwaps}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/explore"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-indigo-500 hover:bg-slate-800 hover:text-white active:scale-95 sm:w-auto"
          >
            {t.ctaExplore}
          </Link>
        </div>
      </div>
    </div>
  );
}