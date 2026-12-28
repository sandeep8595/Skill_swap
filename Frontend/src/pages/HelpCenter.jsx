import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Search,
  ChevronDown,
  Languages,
  Video,
  ArrowLeftRight,
  Compass,
  Mail,
} from "lucide-react";

const content = {
  en: {
    badge: "Help Center",
    heading: "How can we help you?",
    subheading:
      "Find quick answers about sending swap requests, updating your profile, chatting, and starting Google Meet sessions on Skill Swop.",
    searchPlaceholder: "Search your question (e.g., swap, chat, meet)...",
    noResults: "No matching questions found. Try a different keyword.",
    quickLinksTitle: "Quick Guides",
    quickLinks: [
      {
        to: "/meet-setup",
        icon: Video,
        title: "Meet Setup Guide",
        desc: "Learn how to create and share a Google Meet link.",
      },
      {
        to: "/explore",
        icon: Compass,
        title: "Explore Skills",
        desc: "Browse users and send your first swap request.",
      },
      {
        to: "/my-swaps",
        icon: ArrowLeftRight,
        title: "My Swaps",
        desc: "Manage pending, sent, and accepted swap requests.",
      },
    ],
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "How does a skill swap work on Skill Swop?",
        a: "Visit the Explore page, find someone whose skill you want to learn, and click Propose Swap. Once they accept your request, private chat unlocks so you can decide a time and share a Google Meet link.",
      },
      {
        q: "Why can't I start a chat or Meet call before acceptance?",
        a: "To keep the platform safe and avoid spam, chat and video session links only unlock after the other user accepts your swap request in their My Swaps tab.",
      },
      {
        q: "Where can I see my incoming and accepted requests?",
        a: "Open My Swaps from the Navbar. You will see three tabs: Incoming (requests waiting for your approval), Sent (requests you sent), and Accepted (ready for chat and video calls).",
      },
      {
        q: "How do I update my bio or skills?",
        a: "Log in to your account and open your Profile page. Edit your name, bio, skills offered, or skills wanted, then click Save to update your details.",
      },
      {
        q: "Is Skill Swop free to use?",
        a: "Yes. Skill Swop is built for peer-to-peer learning — you teach what you know and learn something new in return without paying course fees.",
      },
      {
        q: "I am facing a login or session issue. What should I do?",
        a: "Try logging out and logging back in, or hard-refresh the page (Ctrl + Shift + R). Make sure your browser allows cookies for the site.",
      },
    ],
    supportTitle: "Still stuck?",
    supportDesc:
      "If your issue is not listed here, reach out to us directly and we will help you sort it out.",
    supportBtn: "Contact Support",
  },

  hi: {
    badge: "हेल्प सेंटर",
    heading: "हम आपकी क्या मदद कर सकते हैं?",
    subheading:
      "Skill Swop पर स्वैप रिक्वेस्ट, प्रोफ़ाइल अपडेट, चैट और Google Meet सेशन से जुड़े हर आम सवाल का जवाब यहाँ मिलेगा।",
    searchPlaceholder: "अपना सवाल खोजें (जैसे swap, chat, meet)...",
    noResults: "कोई मिलता-जुलता सवाल नहीं मिला। कोई दूसरा शब्द लिखकर देखें।",
    quickLinksTitle: "क्विक गाइड्स",
    quickLinks: [
      {
        to: "/meet-setup",
        icon: Video,
        title: "Meet सेटअप गाइड",
        desc: "Google Meet लिंक बनाना और शेयर करना सीखें।",
      },
      {
        to: "/explore",
        icon: Compass,
        title: "Explore Skills",
        desc: "यूज़र्स देखें और अपनी पहली स्वैप रिक्वेस्ट भेजें।",
      },
      {
        to: "/my-swaps",
        icon: ArrowLeftRight,
        title: "My Swaps",
        desc: "पेंडिंग, भेजी गई और एक्सेप्ट की गई रिक्वेस्ट मैनेज करें।",
      },
    ],
    faqTitle: "अक्सर पूछे जाने वाले सवाल (FAQs)",
    faqs: [
      {
        q: "Skill Swop पर स्किल स्वैप कैसे काम करता है?",
        a: "Explore पेज पर जाकर जिस स्किल को सीखना चाहते हैं, उस यूज़र पर Propose Swap क्लिक करें। जैसे ही सामने वाला रिक्वेस्ट एक्सेप्ट करेगा, प्राइवेट चैट खुल जाएगी जहाँ आप टाइम तय करके Google Meet लिंक भेज सकते हैं।",
      },
      {
        q: "रिक्वेस्ट एक्सेप्ट होने से पहले चैट या Meet कॉल क्यों नहीं हो सकती?",
        a: "प्लेटफ़ॉर्म को सेफ रखने और स्पैम रोकने के लिए चैट और वीडियो कॉल लिंक तभी अनलॉक होते हैं जब सामने वाला यूज़र My Swaps में आपकी रिक्वेस्ट एक्सेप्ट कर ले।",
      },
      {
        q: "मुझे अपनी आई हुई और एक्सेप्ट की गई रिक्वेस्ट कहाँ दिखेंगी?",
        a: "Navbar से My Swaps खोलें। वहाँ आपको तीन टैब दिखेंगे: Incoming (जिनपर आपका जवाब बाकी है), Sent (जो आपने भेजी हैं), और Accepted (जहाँ से चैट और Meet शुरू कर सकते हैं)।",
      },
      {
        q: "अपना बायो या स्किल्स कैसे अपडेट करें?",
        a: "अकाउंट में लॉगिन करके Profile पेज खोलें। नाम, बायो, Skills Offered या Skills Wanted बदलकर Save बटन दबा दें।",
      },
      {
        q: "क्या Skill Swop इस्तेमाल करना फ्री है?",
        a: "हाँ। यह पीयर-टू-पीयर लर्निंग प्लेटफ़ॉर्म है — आप जो जानते हैं वह सिखाते हैं और बदले में नई स्किल सीखते हैं, बिना किसी कोर्स फीस के।",
      },
      {
        q: "लॉगिन या सेशन में दिक्कत आ रही हो तो क्या करें?",
        a: "एक बार Logout करके दोबारा Login करें या पेज को हार्ड रिफ्रेश (Ctrl + Shift + R) करें। ध्यान रखें कि ब्राउज़र में वेबसाइट के लिए कुकीज़ अलाउ हों।",
      },
    ],
    supportTitle: "अभी भी दिक्कत आ रही है?",
    supportDesc:
      "अगर आपका सवाल यहाँ नहीं है, तो हमें सीधे ईमेल करें — हम जल्दी से आपकी मदद करेंगे।",
    supportBtn: "सपोर्ट से संपर्क करें",
  },
};

export default function HelpCenter() {
  const [lang, setLang] = useState("en");
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState(0);

  const t = content[lang];

  const filteredFaqs = t.faqs.filter(
    (item) =>
      item.q.toLowerCase().includes(query.toLowerCase()) ||
      item.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-12 text-slate-100 sm:px-6 lg:px-8">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl">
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

        {/* Header + Search */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
            <HelpCircle className="h-3.5 w-3.5" />
            {t.badge}
          </div>
          <h1 className="bg-gradient-to-r from-white via-indigo-100 to-purple-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            {t.heading}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {t.subheading}
          </p>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {t.quickLinks.map(({ to, icon: Icon, title, desc }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-indigo-500/40 hover:bg-slate-900"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 transition group-hover:scale-105">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-sm font-semibold text-white">{title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {desc}
              </p>
            </Link>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mt-12">
          <h2 className="mb-4 text-lg font-bold text-white">{t.faqTitle}</h2>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 text-center text-sm text-slate-400">
              {t.noResults}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition hover:border-slate-700"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-slate-100">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-indigo-400" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-800/80 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-400">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Contact Support Card */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-base font-semibold text-white">
              {t.supportTitle}
            </h3>
            <p className="mt-1 text-sm text-indigo-100/80">{t.supportDesc}</p>
          </div>
          <a
            href="mailto:skillswapsupport1@gmail.com?subject=Skill%20Swop%20Help%20Request&body=Hi%20Skill%20Swop%20Team%2C%0A%0AMujhe%20ye%20issue%20aa%20raha%20hai%3A%0A"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:from-indigo-500 hover:to-purple-500 active:scale-95"
          >
            <Mail className="h-4 w-4" />
            {t.supportBtn}
          </a>
        </div>
      </div>
    </div>
  );
}