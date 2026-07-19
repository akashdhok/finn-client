import React from "react";
import { ArrowRight, Zap, RefreshCw, ShieldCheck, Layers, Users, BarChart3 } from "lucide-react";

const HeroSection = ({ onOpenPresentation }) => {
  // Star positions with custom animation delays for starry sky
  const stars = [
    { top: "10%", left: "12%", size: "w-1 h-1", delay: "0s" },
    { top: "22%", left: "25%", size: "w-1.5 h-1.5", delay: "1s" },
    { top: "16%", left: "42%", size: "w-1 h-1", delay: "0.5s" },
    { top: "28%", left: "70%", size: "w-1.5 h-1.5", delay: "1.5s" },
    { top: "14%", left: "88%", size: "w-1 h-1", delay: "2s" },
    { top: "38%", left: "8%", size: "w-1 h-1", delay: "1.2s" },
    { top: "42%", left: "94%", size: "w-1.5 h-1.5", delay: "0.8s" },
    { top: "20%", left: "58%", size: "w-1 h-1", delay: "2.2s" },
    { top: "32%", left: "35%", size: "w-1 h-1", delay: "1.7s" },
    { top: "48%", left: "18%", size: "w-1.5 h-1.5", delay: "0.3s" },
    { top: "52%", left: "82%", size: "w-1 h-1", delay: "2.5s" },
  ];

  const stats = [
    { label: "Trading Pairs", value: "300+", icon: BarChart3 },
    { label: "Quarterly Volume", value: "$100M+", icon: ShieldCheck },
    { label: "EVM Networks", value: "15+", icon: Layers },
    { label: "Global Users", value: "10K+", icon: Users },
  ];

  return (
    <section className="relative min-h-screen bg-[#02050e] text-white pt-28 pb-12 overflow-hidden flex flex-col justify-between items-center selection:bg-orange-500/30">
      {/* Starry Sky Background Layer with Twinkle Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className={`absolute rounded-full bg-white ${star.size} animate-star-twinkle shadow-[0_0_10px_rgba(255,255,255,0.9)]`}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          />
        ))}
      </div>

      {/* Ambient Pulsing Glow Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-purple-600/15 to-indigo-600/15 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-blue-600/10 rounded-full blur-[170px] pointer-events-none" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1250px] mx-auto px-6 text-center mt-10 sm:mt-14">
        {/* Main Title Stack matching screenshot typography */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-[900] tracking-[-0.03em] leading-[1.04] font-sans">
          <span className="block text-white mb-1 drop-shadow-sm">
            Next-Gen
          </span>
          <span className="block bg-gradient-to-r from-[#b57cfd] via-[#f37ab2] to-[#ffa543] bg-clip-text text-transparent mb-1 filter drop-shadow-[0_4px_20px_rgba(243,122,178,0.25)]">
            Crypto Trading
          </span>
          <span className="block bg-gradient-to-r from-[#4f9ef9] via-[#6e8df8] to-[#ab82f7] bg-clip-text text-transparent filter drop-shadow-[0_4px_20px_rgba(79,158,249,0.25)]">
            Ecosystem
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 max-w-2xl mx-auto text-slate-300 text-base sm:text-xl font-normal leading-relaxed tracking-tight">
          Trade perpetuals, manage assets, and earn rewards—all in one platform
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://dex.finaster.exchange"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative h-13 px-8 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-base shadow-[0_10px_30px_rgba(245,106,0,0.35)] hover:shadow-[0_15px_40px_rgba(245,106,0,0.5)] transition-all duration-300 cursor-pointer flex items-center gap-2 hover:scale-[1.03] active:scale-[0.97] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <span>Start Trading</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </a>

          <button
            onClick={onOpenPresentation}
            className="h-13 px-8 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/20 hover:border-white/30 text-white font-semibold text-base backdrop-blur-md transition-all duration-300 cursor-pointer hover:scale-[1.03] active:scale-[0.97]"
          >
            Learn More
          </button>
        </div>

        {/* Floating Airdrop Card */}
        <div className="mt-14 inline-flex items-center gap-4 p-3 pr-5 pl-4 rounded-2xl bg-[#0b1324]/90 border border-white/10 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] animate-float hover:border-white/20 transition-colors">
          {/* Icon Badge */}
          <div className="w-11 h-11 rounded-xl bg-[#092a27] border border-[#1fc7d4]/30 flex items-center justify-center text-[#1fc7d4] shrink-0 shadow-[0_0_15px_rgba(31,199,212,0.2)]">
            <RefreshCw size={20} className="rotate-45" />
          </div>

          {/* Card Info */}
          <div className="text-left">
            <div className="text-white font-bold text-sm leading-tight">
              Get Free Airdrop
            </div>
            <div className="text-slate-400 text-xs mt-0.5 font-medium">
              Registration Joining Bonus
            </div>
          </div>

          {/* Claim Button */}
          <a
            href="https://dex.finaster.exchange"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 h-9 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 cursor-pointer shrink-0 hover:scale-105 active:scale-95"
          >
            <Zap size={14} className="fill-white text-white" />
            <span>Claim Now</span>
          </a>
        </div>
      </div>

      {/* Bottom Glowing Arc / Dome */}
      <div className="relative w-full max-w-[1400px] mt-12 flex flex-col items-center">
        {/* Dome Shape Overlay */}
        <div className="relative w-full h-44 sm:h-56 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160%] sm:w-[130%] md:w-[110%] h-[600px] rounded-[100%] bg-gradient-to-b from-[#0e214d]/90 via-[#0a1532]/70 to-[#02050e] border-t border-blue-400/20 shadow-[inset_0_25px_60px_rgba(59,130,246,0.18)] backdrop-blur-3xl animate-dome-pulse" />
        </div>

        {/* Mouse Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer group">
          <div className="w-6 h-10 border-2 border-slate-400/60 group-hover:border-slate-300 rounded-full flex justify-center pt-2 transition-colors">
            <div className="w-1 h-2.5 bg-slate-200 rounded-full animate-bounce" />
          </div>
        </div>
      </div>

      {/* Stats Counter Section Below Dome matching user screenshot */}
      <div className="relative z-10 w-full max-w-[1250px] mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1fc7d4] tracking-tight">
              300+
            </div>
            <div className="text-slate-400 text-xs sm:text-sm font-medium mt-2">
              Trading Pairs
            </div>
          </div>

          <div>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1fc7d4] tracking-tight">
              $100M+
            </div>
            <div className="text-slate-400 text-xs sm:text-sm font-medium mt-2">
              Volume
            </div>
          </div>

          <div>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1fc7d4] tracking-tight">
              15+
            </div>
            <div className="text-slate-400 text-xs sm:text-sm font-medium mt-2">
              Blockchains
            </div>
          </div>

          <div>
            <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1fc7d4] tracking-tight">
              10K+
            </div>
            <div className="text-slate-400 text-xs sm:text-sm font-medium mt-2">
              Active Users
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;