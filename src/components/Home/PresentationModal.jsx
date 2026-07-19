import React, { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Share2,
  BarChart3,
  Wallet,
  Award,
  Globe,
  Users,
  Shield,
  Zap,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

const slidesData = [
  // Slide 1: Cover Title
  {
    type: "cover",
    title: "FINASTER",
    subtitle: "Where Traditional Finance Meets Web3 Revolution",
    subtag: "Building Tomorrow's Financial Empire, Today",
    badges: [
      { label: "DEX Exchange", color: "bg-sky-500/10 border-sky-500/30 text-sky-400" },
      { label: "Smart Investments", color: "bg-amber-500/10 border-amber-500/30 text-amber-400" },
      { label: "NFT Power", color: "bg-rose-500/10 border-rose-500/30 text-rose-400" },
      { label: "Global Network", color: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" },
    ],
  },

  // Slide 2: About Finaster Exchange
  {
    type: "about",
    tag: "JAPAN BASED EXCHANGE",
    title: "About Finaster Exchange",
    subtitle: "Community-Powered Decentralized Exchange",
    stats: [
      { val: "$100M+", label: "Daily Volume", icon: BarChart3, color: "text-amber-400" },
      { val: "$30M+", label: "Total Value Locked", icon: Wallet, color: "text-amber-400" },
      { val: "300+", label: "Cryptocurrencies", icon: Award, color: "text-amber-400" },
      { val: "100+", label: "Countries", icon: Globe, color: "text-amber-400" },
    ],
    infoText:
      "Finaster is a Japan-based decentralized exchange with 300+ listed cryptocurrencies, perpetual futures trading, and a community-powered referral program. Every investor's capital works as a Liquidity Provider.",
    cmo: "Chief Marketing Officer: Ms. Megan",
  },

  // Slide 3: The Finaster Vision
  {
    type: "vision",
    tag: "THE COMPLETE ECOSYSTEM",
    title: "The Finaster Vision",
    subtitle: "One Platform. Multiple Income Streams. Unlimited Potential.",
    desc: "A revolutionary DeFi ecosystem where every component works together to maximize your wealth",
    cards: [
      { name: "DEX", title: "Revenue Engine", desc: "Trading fees power returns", icon: BarChart3, color: "bg-sky-500/10 text-sky-400 border-sky-500/30" },
      { name: "0.5%", title: "Daily LPI", desc: "Smart contract automated", icon: Zap, color: "bg-amber-500/10 text-amber-400 border-amber-500/30" },
      { name: "NFT", title: "Asset Ownership", desc: "10-tier certificate system", icon: Award, color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" },
      { name: "61%", title: "Network Power", desc: "15 levels of commissions", icon: Users, color: "bg-teal-500/10 text-teal-400 border-teal-500/30" },
      { name: "39%", title: "Leadership Bonus", desc: "Infinite level team business", icon: Shield, color: "bg-purple-500/10 text-purple-400 border-purple-500/30" },
    ],
    footerTag: "Not Just an Investment Platform - A Complete Financial Lifestyle",
  },

  // Slide 4: LP Investment Package
  {
    type: "lpi-package",
    tag: "INVESTMENT OPPORTUNITY",
    title: "LP Investment Package",
    subtitle: "Your Money Works Like a Liquidity Provider",
    range: "$100 - $100,000",
    stats: [
      { val: "0.4%", label: "DAILY LPI", color: "text-amber-400" },
      { val: "+0.1%", label: "DAILY BONUS", color: "text-emerald-400" },
      { val: "NFT", label: "REWARD", color: "text-purple-400" },
    ],
    totalReturn: "0.5%/Day",
  },

  // Slide 5: Booster Income +0.1%
  {
    type: "booster",
    tag: "BOOST YOUR EARNINGS",
    title: "Booster Income +0.1%",
    subtitle: "Unlock extra daily returns by building your team",
    boxes: [
      { val: "0.4%", label: "BASE LPI", color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20" },
      { val: "+0.1%", label: "BOOSTER", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
      { val: "0.5%", label: "TOTAL DAILY", color: "text-amber-400", bg: "bg-amber-500/20 border-amber-500/40" },
    ],
    reqTitle: "How to Unlock Booster",
    reqVal: "3",
    reqSub: "Direct Referrals Required",
    reqCards: [
      { icon: Zap, title: "Active Investments", desc: "Referrals must have active investments" },
      { icon: Globe, title: "30 Day Window", desc: "Booster active for 30 days" },
    ],
  },
];

export default function PresentationModal({ isOpen, onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentSlide]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentSlide < slidesData.length - 1) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => prev + 1);
        setAnimating(false);
      }, 150);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => prev - 1);
        setAnimating(false);
      }, 150);
    }
  };

  const slide = slidesData[currentSlide] || slidesData[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020a]/95 backdrop-blur-2xl p-4 sm:p-6 selection:bg-amber-500/30">
      {/* Background Starry Sky Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-500/10 rounded-full blur-[180px]" />
      </div>

      <div className="relative w-full max-w-5xl rounded-3xl bg-[#080d1e]/95 border border-white/15 p-6 sm:p-10 shadow-2xl overflow-hidden flex flex-col justify-between min-h-[600px]">
        {/* Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 flex items-center justify-center font-black text-slate-950 text-base shadow-[0_0_15px_rgba(245,106,0,0.4)]">
              F
            </div>
            <span className="text-white font-extrabold text-sm tracking-[0.12em] uppercase">
              FINASTER DECK ({currentSlide + 1} / {slidesData.length})
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Floating Left & Right Controls */}
        <button
          onClick={handlePrev}
          disabled={currentSlide === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#121624]/90 border border-white/15 text-slate-300 hover:text-white disabled:opacity-20 flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={handleNext}
          disabled={currentSlide === slidesData.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#121624]/90 border border-white/15 text-slate-300 hover:text-white disabled:opacity-20 flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slide Content */}
        <div
          className={`my-auto py-6 transition-all duration-300 transform ${
            animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          {slide.type === "cover" && (
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#1b0d2d] border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-4xl shadow-[0_0_40px_rgba(251,191,36,0.35)] animate-pulse mb-4">
                F
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-[#ffbd2e] uppercase tracking-wider">
                {slide.title}
              </h1>
              <p className="text-slate-200 text-lg font-bold mt-2">{slide.subtitle}</p>
              <p className="text-amber-400 text-xs font-semibold mt-1">{slide.subtag}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {slide.badges.map((b, i) => (
                  <span key={i} className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${b.color}`}>
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {slide.type === "about" && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold uppercase mb-3">
                {slide.tag}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-sm font-medium mt-1">{slide.subtitle}</p>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
                {slide.stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="p-4 rounded-xl bg-[#090f1f] border border-white/10 text-center">
                      <Icon size={18} className="text-amber-400 mx-auto mb-2" />
                      <div className="text-xl font-black text-[#ffbd2e]">{s.val}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{s.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-[#0d1222] border border-amber-500/20 text-xs text-slate-300 leading-relaxed">
                {slide.infoText}
              </div>
            </div>
          )}

          {slide.type === "vision" && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-bold uppercase mb-3">
                {slide.tag}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-200 text-sm font-bold mt-1">{slide.subtitle}</p>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-2.5 w-full">
                {slide.cards.map((c, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#090f1f] border border-white/10 flex flex-col items-center text-center">
                    <div className="text-xl font-black text-white">{c.name}</div>
                    <div className="text-xs font-bold text-slate-200 mt-1">{c.title}</div>
                    <div className="text-[10px] text-slate-400 mt-1">{c.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide.type === "lpi-package" && (
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold uppercase mb-3">
                {slide.tag}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white">
                <span className="text-[#34d399]">LP Investment</span> <span className="text-[#ffbd2e]">Package</span>
              </h1>
              <p className="text-slate-300 text-sm mt-1">{slide.subtitle}</p>

              <div className="mt-6 w-full p-6 rounded-2xl bg-[#0a1122] border border-amber-500/30 text-center">
                <div className="text-3xl font-black text-white">{slide.range}</div>
                <div className="text-xs text-slate-400 mt-0.5">Investment Range</div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {slide.stats.map((s, i) => (
                    <div key={i} className="p-3 rounded-lg bg-white/5 border border-white/10 text-center">
                      <div className={`text-xl font-black ${s.color}`}>{s.val}</div>
                      <div className="text-[9px] font-bold text-slate-400 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 rounded-lg bg-[#092212] border border-emerald-500/30 flex items-center justify-between text-emerald-400">
                  <span className="text-xs font-bold text-white">Total Daily Earning</span>
                  <span className="text-lg font-black">{slide.totalReturn}</span>
                </div>
              </div>
            </div>
          )}

          {slide.type === "booster" && (
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold uppercase mb-3">
                {slide.tag}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-[#34d399]">{slide.title}</h1>
              <p className="text-slate-300 text-sm mt-1">{slide.subtitle}</p>

              <div className="mt-6 w-full p-6 rounded-2xl bg-[#0a1122] border border-emerald-500/30 text-center">
                <div className="grid grid-cols-3 gap-2">
                  {slide.boxes.map((b, i) => (
                    <div key={i} className={`p-3 rounded-lg border text-center ${b.bg}`}>
                      <div className={`text-2xl font-black ${b.color}`}>{b.val}</div>
                      <div className="text-[9px] font-bold text-slate-400 mt-0.5">{b.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="flex flex-col items-center gap-2 pt-4 border-t border-white/10">
          <div className="px-4 py-1.5 rounded-full bg-[#0c101d] border border-white/10 flex items-center gap-1.5">
            {slidesData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setAnimating(true);
                  setTimeout(() => {
                    setCurrentSlide(idx);
                    setAnimating(false);
                  }, 150);
                }}
                className={`transition-all cursor-pointer ${
                  currentSlide === idx
                    ? "w-5 h-1.5 bg-amber-400 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                    : "w-1.5 h-1.5 bg-white/20 rounded-full"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
