import React from "react";
import { Users, Award, Trophy, Gift, ArrowRight, Check } from "lucide-react";

const levels = [
  { level: "Level 1 (Direct)", percent: "10.0%", highlight: true },
  { level: "Level 2", percent: "5.0%", highlight: true },
  { level: "Level 3", percent: "3.0%", highlight: false },
  { level: "Level 4", percent: "2.0%", highlight: false },
  { level: "Level 5", percent: "1.5%", highlight: false },
  { level: "Level 6 - 10", percent: "1.0% each", highlight: false },
  { level: "Level 11 - 15", percent: "0.5% each", highlight: false },
];

const ranks = [
  { rank: "Bronze", volume: "$10,000", reward: "$250 Cash Bonus", icon: Trophy },
  { rank: "Silver", volume: "$25,000", reward: "$500 Cash Bonus", icon: Trophy },
  { rank: "Gold", volume: "$50,000", reward: "$1,000 Cash Bonus", icon: Trophy },
  { rank: "Platinum", volume: "$100,000", reward: "$2,500 Cash Bonus", icon: Award },
  { rank: "Diamond", volume: "$250,000", reward: "$5,000 Cash Bonus", icon: Award },
  { rank: "Elite", volume: "$500,000", reward: "$10,000 Bonus + Luxury Watch", icon: Award },
  { rank: "VIP", volume: "$1,000,000", reward: "$25,000 Bonus + Rolex Watch", icon: Gift },
  { rank: "Executive", volume: "$2,500,000", reward: "$50,000 Bonus + International Travel", icon: Gift },
  { rank: "Presidential", volume: "$5,000,000", reward: "$100,000 Bonus + Sports Car", icon: Gift },
  { rank: "Legendary", volume: "$10,000,000", reward: "$250,000 Bonus + Supercar", icon: Gift },
];

export default function AffiliateProgram() {
  return (
    <section id="affiliate" className="relative py-24 bg-[#02050e] text-white overflow-hidden">
      {/* Radial Background Accent */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-pink-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 max-w-[1300px] mx-auto px-6">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-bold uppercase tracking-widest mb-4">
            Affiliate & Leader Rewards
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Earn Unlimited Rewards with <br />
            <span className="bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400 bg-clip-text text-transparent">
              15 Referral Levels
            </span>
          </h2>

          <p className="mt-5 text-slate-300 text-base sm:text-lg">
            Multi-tier commission network structure designed to reward active community builders with up to 61% total payout.
          </p>
        </div>

        {/* 15 Level Commissions & Ranks Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 15 Referral Levels Table */}
          <div className="lg:col-span-5 rounded-3xl bg-[#090f20]/90 border border-white/10 p-7 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl font-black text-white">Referral Level Breakdown</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">Earn down to 15 levels deep</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400">
                <Users size={20} />
              </div>
            </div>

            <div className="space-y-3">
              {levels.map((lvl, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    lvl.highlight
                      ? "bg-gradient-to-r from-pink-500/15 to-transparent border-pink-500/30 font-bold"
                      : "bg-white/5 border-white/5 text-slate-300"
                  }`}
                >
                  <span className="text-sm font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-pink-400" />
                    <span>{lvl.level}</span>
                  </span>
                  <span className="text-base font-black text-amber-400">{lvl.percent}</span>
                </div>
              ))}
            </div>

            <a
              href="https://dex.finaster.exchange"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 hover:from-pink-400 hover:to-amber-400 text-slate-950 font-black text-sm text-center block transition-all shadow-lg hover:scale-[1.02]"
            >
              Get Your Referral Link
            </a>
          </div>

          {/* Right: Leader Rank Milestones */}
          <div className="lg:col-span-7 rounded-3xl bg-[#090f20]/90 border border-white/10 p-7 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <h3 className="text-xl font-black text-white">Leader Rank Rewards</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">Achieve volume milestones for cash & luxury gifts</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Trophy size={20} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {ranks.map((r, i) => {
                const Icon = r.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-black uppercase text-amber-400 tracking-wider">
                        {r.rank}
                      </span>
                      <Icon size={16} className="text-slate-400" />
                    </div>

                    <div className="text-xs text-slate-400 font-medium">
                      Volume: <span className="text-white font-bold">{r.volume}</span>
                    </div>

                    <div className="mt-2 text-xs font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5">
                      <Check size={12} />
                      <span>{r.reward}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
