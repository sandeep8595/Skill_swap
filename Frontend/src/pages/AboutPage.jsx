import React from 'react';
import { Link } from 'react-router-dom';
import {
  Repeat,
  Users,
  Video,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  MessageSquare,
  Globe,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: Repeat,
    title: 'Zero-Cost Skill Swapping',
    description:
      'No expensive courses or subscriptions. Teach a skill you already know and learn something new directly from another learner.',
  },
  {
    icon: Users,
    title: 'Real Peer-to-Peer Matching',
    description:
      'List your offered and wanted skills on your profile so the right people can discover you and send swap requests easily.',
  },
  {
    icon: MessageSquare,
    title: 'Built-in Messaging',
    description:
      'Once a swap request is accepted, chat directly with your match to plan topics, timings, and learning goals.',
  },
  {
    icon: Video,
    title: 'Live Learning Sessions',
    description:
      'Jump on a quick Google Meet or Zoom call to share screens, practise together, and solve doubts in real time.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Create Your Profile',
    description:
      'Sign up for free and add the skills you can teach along with the skills you want to learn.',
  },
  {
    step: '02',
    title: 'Explore & Connect',
    description:
      'Browse the Explore page to find learners whose skills match yours, then send a swap request.',
  },
  {
    step: '03',
    title: 'Chat & Swap Skills',
    description:
      'After they accept, use messaging to schedule a session and start learning together.',
  },
];

export default function About() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[600px] rounded-full bg-indigo-600/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:py-20">
        {/* Hero Section */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            About Skill Swop
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Learn anything by sharing{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              what you already know
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            Skill Swop is a peer-to-peer skill exchange platform built for
            students, developers, and lifelong learners. Instead of paying for
            another recorded course, you connect directly with real people to
            teach, learn, and grow together.
          </p>
        </section>

        {/* Mission Card */}
        <section className="mt-14 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-10 backdrop-blur-md">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Everyone is good at something—whether it&apos;s Java, React, UI
                design, video editing, or spoken English. Our goal is to make
                practical learning accessible to everyone by turning knowledge
                into a shared exchange rather than a paid barrier.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <Globe className="h-5 w-5 text-indigo-400 mb-2" />
                <p className="text-sm font-semibold text-white">Learn Anywhere</p>
                <p className="mt-1 text-xs text-slate-400">
                  Connect online from your phone or laptop.
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <ShieldCheck className="h-5 w-5 text-purple-400 mb-2" />
                <p className="text-sm font-semibold text-white">100% Free</p>
                <p className="mt-1 text-xs text-slate-400">
                  No hidden fees—just fair skill-for-skill swaps.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="mt-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Why Use Skill Swop?
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Everything you need to find a match, chat, and start learning.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-indigo-500/40"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 text-indigo-400 border border-indigo-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section className="mt-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              How It Works
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Start your first skill swap in three simple steps.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <span className="text-xs font-bold tracking-wider text-indigo-400">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="mt-16 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-indigo-600/20 via-purple-600/15 to-slate-900 p-8 text-center">
          <h2 className="text-2xl font-bold text-white">
            Ready to swap your first skill?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Create your free account, list your skills, and connect with learners
            who want to grow just like you.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={user ? '/explore' : '/register'}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:from-indigo-500 hover:to-purple-500 active:scale-95"
            >
              {user ? 'Explore Skills' : 'Get Started Free'}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/explore"
              className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-indigo-500 hover:text-white"
            >
              Browse Users
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}