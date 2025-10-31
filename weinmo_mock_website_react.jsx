import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Flame, Baby, Music2, Car, Sandwich } from "lucide-react";

// Inline Weinmo logo (hotdog with wheels)
const WeinmoLogo = ({ className = "w-14 h-14" }) => (
  <svg viewBox="0 0 200 120" className={className} aria-label="Weinmo logo: hotdog with wheels">
    <defs>
      <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.25" />
      </filter>
    </defs>
    <g filter="url(#shadow)">
      {/* Bun */}
      <rect x="20" y="30" rx="24" ry="24" width="160" height="60" fill="#F2AA3D" stroke="#222" strokeWidth="6" />
      {/* Sausage */}
      <rect x="25" y="18" rx="24" ry="24" width="150" height="44" fill="#C7362E" stroke="#222" strokeWidth="6" />
      {/* Relish */}
      <path d="M40 30 C55 20, 75 40, 95 30 S135 40, 160 30" fill="none" stroke="#2E9F4D" strokeWidth="8" strokeLinecap="round" />
      {/* Mustard */}
      <path d="M35 44 C55 54, 75 34, 95 44 S135 34, 165 44" fill="none" stroke="#F4C430" strokeWidth="8" strokeLinecap="round" />
      {/* Wheels */}
      <g>
        <circle cx="65" cy="98" r="16" fill="#222" />
        <circle cx="65" cy="98" r="7" fill="#fff" />
        <circle cx="145" cy="98" r="16" fill="#222" />
        <circle cx="145" cy="98" r="7" fill="#fff" />
      </g>
    </g>
  </svg>
);

export default function WeinmoSite() {
  const [email, setEmail] = useState("");

  const features = [
    {
      icon: <Flame className="w-6 h-6" />, title: "AutoBun™ Cooking", desc: "Our proprietary in‑car system grills, warms, and assembles a perfect hotdog while you ride."
    },
    {
      icon: <Baby className="w-6 h-6" />, title: "Kid‑Panic Proof", desc: "For small passengers with big appetites: zero‑wait snacks on board."
    },
    {
      icon: <Music2 className="w-6 h-6" />, title: "Post‑Concert Rescue", desc: "Leave the venue, enter the bun zone. Recovery fuel, no lines."
    },
    {
      icon: <Shield className="w-6 h-6" />, title: "Food‑Safe by Design", desc: "Sensor‑guided cooking profiles and HACCP‑friendly logs baked into every ride."
    },
  ];

  const steps = [
    { n: 1, title: "Request Weinmo", desc: "Open the app, tap the hotdog." },
    { n: 2, title: "Roll & Grill", desc: "Autonomy drives. AutoBun™ sizzles." },
    { n: 3, title: "Snack & Arrive", desc: "Pull up with perfect condiments—and perfect timing." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <WeinmoLogo className="w-12 h-12" />
            <div className="font-bold text-2xl tracking-tight">Weinmo</div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#how" className="hover:text-slate-900">How it works</a>
            <a href="#press" className="hover:text-slate-900">Press</a>
            <a href="#cta" className="px-4 py-2 rounded-2xl bg-slate-900 text-white hover:opacity-90">Get Early Access</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight"
            >
              Autonomous <span className="text-amber-600">Snacking</span> at Scale
            </motion.h1>
            <p className="mt-5 text-lg text-slate-700 max-w-prose">
              Why ride hungry? Weinmo pairs self‑driving mobility with our proprietary <span className="font-semibold">AutoBun™</span> in‑car cooking system, delivering a perfectly crafted hotdog the moment you need it—after festivals, during traffic, or whenever the hangry hits.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#cta" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 text-white hover:opacity-90">
                Join the Waitlist <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#how" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-300 hover:border-slate-400">
                See How It Works
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-600">
              <div className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/>Zero‑wait snacks</div>
              <div className="inline-flex items-center gap-2"><Car className="w-4 h-4"/>Level‑whatever autonomy*</div>
              <div className="inline-flex items-center gap-2"><Sandwich className="w-4 h-4"/>Kosher & vegan options</div>
            </div>
            <p className="mt-2 text-xs text-slate-400">*This is a Halloween startup. Please do not actually attempt autonomy.</p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-6 border border-slate-200 flex items-center justify-center"
          >
            <WeinmoLogo className="w-full max-w-md h-auto" />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white/60 border-y border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight">Why riders choose Weinmo</h2>
          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-white shadow-sm border border-slate-200 p-5">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 grid place-items-center mb-3">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-sm text-slate-600 mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">How it works</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl bg-white shadow-sm border border-slate-200 p-6">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white grid place-items-center font-bold">{s.n}</div>
              <h3 className="mt-3 font-semibold text-lg">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-2">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRESS / QUOTES */}
      <section id="press" className="bg-gradient-to-b from-amber-50 to-white border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight">What people are saying</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              { q: "Finally, a startup solving a real problem: post‑concert hunger.", a: "— Absolutely Real Tech Journalist" },
              { q: "My kid didn’t melt down in traffic. 10/10 would bun again.", a: "— Beta Rider #143" },
              { q: "Is it Level 5? No. Is it Level Fun? Yes.", a: "— Industry Analyst, Probably" },
            ].map((item, i) => (
              <blockquote key={i} className="rounded-2xl bg-white shadow-sm border border-slate-200 p-6 text-slate-700">
                <p className="italic">“{item.q}”</p>
                <cite className="not-italic block mt-3 text-slate-500 text-sm">{item.a}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-10 shadow-xl grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl md:text-4xl font-bold tracking-tight">Be first in line for a rolling snack.</h3>
            <p className="mt-3 text-slate-300 max-w-prose">Join the waitlist for early access drops, pop‑up routes after big events, and limited‑edition condiment collabs.</p>
          </div>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@hungry.com"
              className="flex-1 rounded-2xl px-4 py-3 text-slate-900 bg-white placeholder-slate-500"
            />
            <button className="px-5 py-3 rounded-2xl bg-amber-400 text-slate-900 font-semibold hover:brightness-95">
              I’m In
            </button>
          </form>
          <p className="text-xs text-slate-400 col-span-full">By joining you agree to receive emails about buns, puns, and runs.</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 py-10 text-sm">
        <div className="mx-auto max-w-6xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <WeinmoLogo className="w-8 h-8" />
            <span className="font-semibold">Weinmo</span>
            <span className="text-slate-500">· Autonomous Snacking at Scale</span>
          </div>
          <div className="text-slate-500 flex items-center gap-4">
            <a href="#" className="hover:text-slate-900">Terms</a>
            <a href="#" className="hover:text-slate-900">Privacy</a>
            <a href="#" className="hover:text-slate-900">Press Kit</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
