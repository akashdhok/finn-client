import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Share2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  BarChart3,
  Wallet,
  Award,
  Globe,
  Users,
  Shield,
  Zap,
  CheckCircle2,
  Lock,
  Sparkles,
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

  // Slide 6: LPI Investment Packages Tiers
  {
    type: "tiers",
    tag: "10 INVESTMENT TIERS",
    title: "LPI Package Tier Breakdown",
    subtitle: "Transparent Yield Structured for Every Portfolio Size",
    tierList: [
      { tier: "Starter", min: "$50", max: "$249", yield: "0.30%/day" },
      { tier: "Basic", min: "$250", max: "$999", yield: "0.35%/day" },
      { tier: "Silver", min: "$1,000", max: "$4,999", yield: "0.40%/day" },
      { tier: "Gold", min: "$5,000", max: "$9,999", yield: "0.45%/day" },
      { tier: "Platinum", min: "$10,000", max: "$24,999", yield: "0.50%/day" },
      { tier: "Diamond", min: "$25,000", max: "$49,999", yield: "0.55%/day" },
      { tier: "Elite", min: "$50,000", max: "$99,999", yield: "0.60%/day" },
      { tier: "VIP", min: "$100,000", max: "$249,999", yield: "0.65%/day" },
      { tier: "Executive", min: "$250,000", max: "$499,999", yield: "0.70%/day" },
      { tier: "Presidential", min: "$500,000+", max: "Unlimited", yield: "0.75%/day" },
    ],
  },

  // Slide 7: 15-Level Referral Affiliate Commission
  {
    type: "affiliate",
    tag: "61% COMMISSION POOL",
    title: "15-Level Affiliate System",
    subtitle: "Earn Multi-Generational Referral Commissions Deep into the Network",
    levels: [
      { level: "Level 1", pct: "10.0%" },
      { level: "Level 2", pct: "5.0%" },
      { level: "Level 3", pct: "3.0%" },
      { level: "Level 4", pct: "2.0%" },
      { level: "Level 5", pct: "1.5%" },
      { level: "Levels 6-10", pct: "1.0% each" },
      { level: "Levels 11-15", pct: "0.5% each" },
    ],
    info: "All referral commissions are distributed automatically via BSC smart contracts on a weekly payout schedule.",
  },

  // Slide 8: Leader Rank Rewards
  {
    type: "ranks",
    tag: "LUXURY RANK REWARDS",
    title: "Leader Rank Milestones",
    subtitle: "Turn Network Volume into Cash Bonuses and Luxury Vehicles",
    ranks: [
      { rank: "Bronze", target: "$5,000", bonus: "$250 Cash" },
      { rank: "Silver", target: "$15,000", bonus: "$750 Cash" },
      { rank: "Gold", target: "$50,000", bonus: "$2,500 Cash" },
      { rank: "Platinum", target: "$150,000", bonus: "Apple Ecosystem" },
      { rank: "Diamond", target: "$500,000", bonus: "Rolex Watch" },
      { rank: "Crown", target: "$1.5M", bonus: "Dubai Luxury Trip" },
      { rank: "Ambassador", target: "$5.0M", bonus: "Luxury Sedan Car" },
      { rank: "President", target: "$15.0M", bonus: "Supercar Reward" },
    ],
  },

  // Slide 9: NFT Certificate Staking
  {
    type: "nft",
    tag: "12% APY STAKING",
    title: "NFT Certificates & Staking",
    subtitle: "Verifiable On-Chain Digital Asset Ownership",
    features: [
      "Mint verified digital NFT ownership certificates on Binance Smart Chain.",
      "Lock certificates into staking pools to generate up to 12% APY yield.",
      "Transfer or trade NFT certificates freely on open secondary marketplaces.",
      "100% smart contract code security verified by third-party audit firms.",
    ],
  },

  // Slide 10: Finaster Telegram Bot
  {
    type: "bot",
    tag: "TELEGRAM WEB APP",
    title: "Finaster Telegram Bot",
    subtitle: "Trade, Deposit & Share Direct from Telegram",
    features: [
      "Complete Web3 trading interface operating directly inside Telegram.",
      "24/7 instant push notifications for every deposit, payout, and referral.",
      "Generate referral links with 1-click sharing to Telegram groups and chats.",
      "Passwordless login with instant OTP and Telegram OAuth verification.",
    ],
    botLink: "https://t.me/FinasterExchangeBot",
  },

  // Slide 11: Finaster AI Support Assistant
  {
    type: "ai",
    tag: "24/7 SMART ASSISTANT",
    title: "Finaster AI Assistant",
    subtitle: "Custom DeFi Intelligence Engine Trained on Finaster Protocol",
    features: [
      "Instant 24/7 answers regarding LPI returns, packages, and rank requirements.",
      "Multi-language support for international community members.",
      "Smart yield calculator forecasting daily and annual returns automatically.",
      "Direct 1-click escalation to human VIP support representatives.",
    ],
  },

  // Slide 12: Finaster Pay Crypto Card
  {
    type: "pay",
    tag: "GLOBAL PAYMENTS",
    title: "Finaster Pay System",
    subtitle: "Bridge Web3 Profits Directly to Real-World Spending",
    features: [
      "Virtual and physical debit cards supported in 150+ countries worldwide.",
      "Instant crypto-to-fiat conversion at official Visa/Mastercard POS terminals.",
      "Multi-signature vault security keeping funds safe prior to card spend.",
      "Zero annual maintenance fees for active LPI package holders.",
    ],
  },

  // Slide 13: Open Ledger Live Feed
  {
    type: "ledger",
    tag: "TRANSPARENCY FIRST",
    title: "Open Ledger Architecture",
    subtitle: "100% Verified On-Chain Transaction Stream",
    stats: [
      { val: "426,000+", label: "Verified Transactions" },
      { val: "$4.20M+", label: "Total Volume Streamed" },
      { val: "100%", label: "Smart Contract Audit Pass" },
    ],
  },

  // Slide 14: Security & Audit
  {
    type: "security",
    tag: "ENTERPRISE SECURITY",
    title: "Security & Compliance",
    subtitle: "Bank-Grade Asset Protection for Peace of Mind",
    features: [
      "Cold storage multi-signature key vaults for investor liquidity reserves.",
      "Automated rate-limiting and DDoS mitigation infrastructure.",
      "Third-party audited smart contracts with zero critical vulnerabilities.",
      "Strict KYC and anti-money laundering compliance framework.",
    ],
  },

  // Slide 15: Market Opportunity
  {
    type: "market",
    tag: "DEFI MARKET EXPANSION",
    title: "Market Opportunity",
    subtitle: "Tapping into a Multi-Trillion Dollar Web3 Asset Economy",
    stats: [
      { val: "500M+", label: "Global Crypto Holders" },
      { val: "$3.0 Trillion", label: "Projected 2026 DeFi Market Cap" },
      { val: "42% CAGR", label: "DeFi Adoption Growth Rate" },
    ],
  },

  // Slide 16: Roadmap
  {
    type: "roadmap",
    tag: "PROTOCOL ROADMAP",
    title: "Finaster Strategic Roadmap",
    subtitle: "Executing Milestones from Foundation to Global Empire",
    quarters: [
      { q: "Q1 2026", title: "DEX & LPI Launch", desc: "Orderbook engine deployment & LPI 10-tier rollout." },
      { q: "Q2 2026", title: "Telegram App & Pay", desc: "Telegram web app integration & virtual Visa cards." },
      { q: "Q3 2026", title: "NFT & AI Support", desc: "NFT staking certificates & 24/7 DeFi AI model." },
      { q: "Q4 2026", title: "Global Expansion", desc: "Physical card delivery & cross-chain DEX aggregation." },
    ],
  },

  // Slide 17: Multi-Chain DEX Engine
  {
    type: "dex-engine",
    tag: "100,000 TPS ENGINE",
    title: "Orderbook DEX Performance",
    subtitle: "Institutional Latency with Decentralized Self-Custody",
    features: [
      "Off-chain order matching engine operating under 10ms execution latency.",
      "On-chain settlement on EVM blockchains guaranteeing zero custody risk.",
      "TradingView professional charting with 50+ technical indicators.",
    ],
  },

  // Slide 18: Ecosystem Synergy
  {
    type: "synergy",
    tag: "FLYWEEL MODEL",
    title: "Ecosystem Economic Flywheel",
    subtitle: "Every Transaction Fuels Liquidity & Investor Yields",
    features: [
      "DEX trading fees automatically reinforce LPI daily yield pools.",
      "Affiliate rewards incentivize organic referral network expansion.",
      "NFT staking locks supply to increase long-term token value.",
    ],
  },

  // Slide 19: Join Finaster
  {
    type: "cta",
    tag: "JOIN THE REVOLUTION",
    title: "Join the Finaster Empire",
    subtitle: "Your Gateway to Financial Freedom Starts Today",
    ctaButtons: [
      { label: "Launch DEX Exchange", href: "https://dex.finaster.exchange", primary: true },
      { label: "Create Account", route: "/register", primary: false },
    ],
  },
];

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const navigate = useNavigate();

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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Finaster Presentation",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Presentation link copied to clipboard!");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide]);

  const slide = slidesData[currentSlide];

  return (
    <div className="relative min-h-screen bg-[#04020a] text-white flex flex-col justify-between items-center p-4 sm:p-6 overflow-hidden font-sans selection:bg-amber-500/30">
      {/* Starry Sky Background with Warm Gold Ambient Radial Glow matching Screenshot 1 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[200px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[160px]" />
      </div>

      {/* Top Controls Header */}
      <header className="relative z-20 w-full max-w-7xl flex items-center justify-between py-2">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-[#121624]/80 text-slate-300 text-xs font-semibold hover:text-white hover:bg-white/10 transition-all cursor-pointer shadow-md"
        >
          <Home size={14} />
          <span>Back to Home</span>
        </button>

        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-amber-500/30 bg-[#231a08] text-amber-400 text-xs font-bold hover:bg-amber-500/20 transition-all cursor-pointer shadow-md"
        >
          <Share2 size={13} />
          <span>Share</span>
        </button>
      </header>

      {/* Floating Left Arrow */}
      <button
        onClick={handlePrev}
        disabled={currentSlide === 0}
        className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#121624]/90 border border-white/15 text-slate-300 hover:text-white hover:scale-110 disabled:opacity-20 flex items-center justify-center transition-all cursor-pointer shadow-2xl"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Floating Right Arrow */}
      <button
        onClick={handleNext}
        disabled={currentSlide === slidesData.length - 1}
        className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#121624]/90 border border-white/15 text-slate-300 hover:text-white hover:scale-110 disabled:opacity-20 flex items-center justify-center transition-all cursor-pointer shadow-2xl"
      >
        <ChevronRight size={22} />
      </button>

      {/* Main Slide Render Container */}
      <main className="relative z-10 w-full max-w-5xl my-auto py-8 flex flex-col items-center justify-center min-h-[580px]">
        <div
          className={`w-full transition-all duration-300 transform ${
            animating ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
        >
          {/* SLIDE 1: COVER SLIDE */}
          {slide.type === "cover" && (
            <div className="flex flex-col items-center text-center">
              {/* Circular Logo Badge */}
              <div className="w-24 h-24 rounded-full bg-[#1b0d2d] border border-amber-500/40 flex items-center justify-center text-amber-400 font-black text-5xl shadow-[0_0_50px_rgba(251,191,36,0.35)] animate-pulse mb-6">
                F
              </div>

              <h1 className="text-5xl sm:text-7xl font-black text-[#ffbd2e] tracking-wider uppercase drop-shadow-[0_4px_30px_rgba(255,189,46,0.4)]">
                {slide.title}
              </h1>

              <p className="text-slate-200 text-lg sm:text-2xl font-bold mt-4 max-w-2xl">
                {slide.subtitle}
              </p>

              <p className="text-amber-400 text-sm sm:text-base font-semibold mt-3">
                {slide.subtag}
              </p>

              {/* 4 Pill Badges */}
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {slide.badges.map((b, i) => (
                  <span
                    key={i}
                    className={`px-5 py-2 rounded-full text-xs font-semibold border backdrop-blur-md shadow-md ${b.color}`}
                  >
                    {b.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 2: ABOUT FINASTER */}
          {slide.type === "about" && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>

              <h1 className="text-4xl sm:text-6xl font-black text-[#ffbd2e] tracking-tight">
                {slide.title}
              </h1>

              <p className="text-slate-300 text-base font-medium mt-2">
                {slide.subtitle}
              </p>

              {/* 4 Stat Boxes Grid */}
              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                {slide.stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-[#090f1f]/80 border border-white/10 text-center backdrop-blur-md"
                    >
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-3">
                        <Icon size={20} />
                      </div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#ffbd2e]">
                        {s.val}
                      </div>
                      <div className="text-xs text-slate-400 mt-1 font-medium">
                        {s.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Info Banner */}
              <div className="mt-8 w-full p-6 rounded-2xl bg-[#0d1222]/90 border border-amber-500/20 text-center">
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl mx-auto font-normal">
                  {slide.infoText}
                </p>

                <p className="text-amber-400 text-xs font-bold mt-3">
                  {slide.cmo}
                </p>

                <a
                  href="https://dex.finaster.exchange"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  <ExternalLink size={14} />
                  <span>Visit DEX Exchange</span>
                </a>
              </div>
            </div>
          )}

          {/* SLIDE 3: THE FINASTER VISION */}
          {slide.type === "vision" && (
            <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>

              <h1 className="text-4xl sm:text-6xl font-black text-[#ffbd2e] tracking-tight">
                {slide.title}
              </h1>

              <p className="text-slate-200 text-base font-bold mt-2">
                {slide.subtitle}
              </p>

              <p className="text-slate-400 text-xs mt-1">
                {slide.desc}
              </p>

              {/* 5 Cards Row matching Screenshot 2 */}
              <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3 w-full">
                {slide.cards.map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <div
                      key={i}
                      className="p-5 rounded-2xl bg-[#090f1f]/80 border border-white/10 flex flex-col items-center text-center hover:border-amber-500/40 transition-colors"
                    >
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-3 ${c.color}`}>
                        <Icon size={20} />
                      </div>
                      <div className="text-2xl font-black text-white">{c.name}</div>
                      <div className="text-xs font-bold text-slate-200 mt-1">{c.title}</div>
                      <div className="text-[11px] text-slate-400 mt-1 leading-snug">{c.desc}</div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Tag Banner */}
              <div className="mt-8 w-full py-3.5 px-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-bold text-center">
                {slide.footerTag}
              </div>
            </div>
          )}

          {/* SLIDE 4: LP INVESTMENT PACKAGE */}
          {slide.type === "lpi-package" && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>

              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
                <span className="text-[#34d399]">LP Investment</span> <span className="text-[#ffbd2e]">Package</span>
              </h1>

              <p className="text-slate-300 text-base font-medium mt-2">
                {slide.subtitle}
              </p>

              {/* Main Card Box matching Screenshot 3 */}
              <div className="mt-8 w-full p-8 rounded-3xl bg-[#0a1122]/90 border border-amber-500/30 text-center shadow-2xl backdrop-blur-2xl">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto mb-3">
                  <Wallet size={24} />
                </div>

                <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                  LP Package
                </div>

                <div className="text-4xl sm:text-5xl font-black text-white mt-2">
                  {slide.range}
                </div>

                <div className="text-xs text-slate-400 mt-1 font-medium">
                  Investment Range
                </div>

                {/* 3 Stats Row inside card */}
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {slide.stats.map((s, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                      <div className={`text-2xl font-black ${s.color}`}>{s.val}</div>
                      <div className="text-[10px] font-bold text-slate-400 mt-1">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Bottom Total Earning Bar */}
                <div className="mt-6 p-4 rounded-xl bg-[#092212] border border-emerald-500/30 flex items-center justify-between text-emerald-400">
                  <span className="text-xs font-bold text-white">Total Daily Earning</span>
                  <span className="text-xl font-black text-emerald-400">{slide.totalReturn}</span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 5: BOOSTER INCOME */}
          {slide.type === "booster" && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>

              <h1 className="text-4xl sm:text-6xl font-black text-[#34d399] tracking-tight">
                {slide.title}
              </h1>

              <p className="text-slate-300 text-base font-medium mt-2">
                {slide.subtitle}
              </p>

              {/* Main Card Box matching Screenshot 4 */}
              <div className="mt-8 w-full p-8 rounded-3xl bg-[#0a1122]/90 border border-emerald-500/30 text-center shadow-2xl backdrop-blur-2xl">
                {/* 3 Stat boxes */}
                <div className="grid grid-cols-3 gap-3">
                  {slide.boxes.map((b, i) => (
                    <div key={i} className={`p-4 rounded-xl border text-center ${b.bg}`}>
                      <div className={`text-2xl sm:text-3xl font-black ${b.color}`}>{b.val}</div>
                      <div className="text-[10px] font-bold text-slate-400 mt-1">{b.label}</div>
                    </div>
                  ))}
                </div>

                {/* Requirements Section */}
                <div className="mt-8 p-6 rounded-2xl bg-[#060b17] border border-white/10 text-center">
                  <div className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-4">
                    {slide.reqTitle}
                  </div>

                  <div className="flex flex-col items-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-black text-2xl mb-1">
                      <Users size={22} />
                    </div>
                    <div className="text-3xl font-black text-white">{slide.reqVal}</div>
                    <div className="text-xs text-slate-400 font-medium">{slide.reqSub}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {slide.reqCards.map((c, i) => {
                      const Icon = c.icon;
                      return (
                        <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-left">
                          <Icon size={18} className="text-emerald-400 shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-white">{c.title}</div>
                            <div className="text-[10px] text-slate-400">{c.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 6: TIERS TABLE */}
          {slide.type === "tiers" && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-sm mt-1">{slide.subtitle}</p>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-3 w-full">
                {slide.tierList.map((t, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#090f1f] border border-white/10 text-center">
                    <div className="text-xs font-bold text-amber-400">{t.tier}</div>
                    <div className="text-lg font-black text-white mt-1">{t.min}</div>
                    <div className="text-[11px] text-emerald-400 font-bold mt-1">{t.yield}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 7: AFFILIATE SYSTEM */}
          {slide.type === "affiliate" && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-sm mt-1">{slide.subtitle}</p>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
                {slide.levels.map((l, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#090f1f] border border-white/10 text-center">
                    <div className="text-xs font-bold text-slate-400">{l.level}</div>
                    <div className="text-xl font-black text-emerald-400 mt-1">{l.pct}</div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs text-slate-400 bg-white/5 border border-white/10 p-3 rounded-xl max-w-2xl">
                {slide.info}
              </p>
            </div>
          )}

          {/* SLIDE 8: LEADER RANKS */}
          {slide.type === "ranks" && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-sm mt-1">{slide.subtitle}</p>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
                {slide.ranks.map((r, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#090f1f] border border-white/10 text-center">
                    <div className="text-xs font-bold text-amber-400">{r.rank}</div>
                    <div className="text-sm font-semibold text-slate-400 mt-1">Target: {r.target}</div>
                    <div className="text-sm font-black text-emerald-400 mt-1">{r.bonus}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* GENERIC FEATURE LIST SLIDES (NFT, BOT, AI, PAY, SECURITY, ENGINE, SYNERGY) */}
          {(slide.type === "nft" ||
            slide.type === "bot" ||
            slide.type === "ai" ||
            slide.type === "pay" ||
            slide.type === "security" ||
            slide.type === "dex-engine" ||
            slide.type === "synergy") && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-6xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-base font-medium mt-2">{slide.subtitle}</p>

              <div className="mt-8 space-y-3 w-full">
                {slide.features.map((f, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#090f1f] border border-white/10 flex items-center gap-3 text-left">
                    <CheckCircle2 size={20} className="text-amber-400 shrink-0" />
                    <span className="text-sm text-slate-200 font-medium">{f}</span>
                  </div>
                ))}
              </div>

              {slide.botLink && (
                <a
                  href={slide.botLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm shadow-lg hover:scale-105 transition-all"
                >
                  <span>Open Telegram Bot</span>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          )}

          {/* SLIDE 13: OPEN LEDGER */}
          {slide.type === "ledger" && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-6xl font-black text-[#34d399]">{slide.title}</h1>
              <p className="text-slate-300 text-base font-medium mt-2">{slide.subtitle}</p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {slide.stats.map((s, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-[#090f1f] border border-white/10 text-center">
                    <div className="text-3xl font-black text-amber-400">{s.val}</div>
                    <div className="text-xs text-slate-400 font-medium mt-2">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 15: MARKET OPPORTUNITY */}
          {slide.type === "market" && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-6xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-base font-medium mt-2">{slide.subtitle}</p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {slide.stats.map((s, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-[#090f1f] border border-white/10 text-center">
                    <div className="text-3xl font-black text-emerald-400">{s.val}</div>
                    <div className="text-xs text-slate-400 font-medium mt-2">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 16: ROADMAP */}
          {slide.type === "roadmap" && (
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-4xl sm:text-6xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-300 text-base font-medium mt-2">{slide.subtitle}</p>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
                {slide.quarters.map((q, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#090f1f] border border-white/10 text-left">
                    <div className="text-xs font-bold text-amber-400">{q.q}</div>
                    <div className="text-base font-bold text-white mt-1">{q.title}</div>
                    <div className="text-xs text-slate-400 mt-2 leading-relaxed">{q.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SLIDE 19: CTA SLIDE */}
          {slide.type === "cta" && (
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-4">
                {slide.tag}
              </span>
              <h1 className="text-5xl sm:text-7xl font-black text-[#ffbd2e]">{slide.title}</h1>
              <p className="text-slate-200 text-lg font-bold mt-3">{slide.subtitle}</p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                {slide.ctaButtons.map((btn, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (btn.route) navigate(btn.route);
                      if (btn.href) window.open(btn.href, "_blank", "noopener,noreferrer");
                    }}
                    className={`h-13 px-8 rounded-xl font-black text-sm uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-2 hover:scale-105 ${
                      btn.primary
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25"
                        : "bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                    }`}
                  >
                    <span>{btn.label}</span>
                    <ExternalLink size={16} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Bottom Center Pagination Pill Bar matching Screenshots */}
      <footer className="relative z-20 w-full flex flex-col items-center gap-2 py-3">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          SWIPE TO EXPLORE
        </div>

        {/* Pill Slider Controls */}
        <div className="px-4 py-2 rounded-full bg-[#0c101d] border border-white/10 backdrop-blur-xl flex items-center gap-1.5 shadow-2xl">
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
              className={`transition-all duration-300 cursor-pointer ${
                currentSlide === idx
                  ? "w-6 h-1.5 bg-amber-400 rounded-full shadow-[0_0_10px_rgba(251,191,36,0.8)]"
                  : "w-1.5 h-1.5 bg-white/20 hover:bg-white/50 rounded-full"
              }`}
            />
          ))}
        </div>

        {/* Bottom Right Slide Counter Badge */}
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 px-3 py-1.5 rounded-lg bg-[#0c101d]/90 border border-white/10 text-slate-400 text-xs font-mono font-bold shadow-lg">
          {currentSlide + 1} / {slidesData.length}
        </div>
      </footer>
    </div>
  );
}
