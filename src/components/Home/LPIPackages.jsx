import React, { useState } from "react";
import { DollarSign, CheckCircle, TrendingUp, Sparkles, ShieldCheck } from "lucide-react";

const packages = [
  { tier: "Starter", range: "$50 - $249", daily: "0.3%", monthly: "9.0%", badge: "Tier 1", highlight: false },
  { tier: "Basic", range: "$250 - $999", daily: "0.35%", monthly: "10.5%", badge: "Tier 2", highlight: false },
  { tier: "Silver", range: "$1,000 - $4,999", daily: "0.4%", monthly: "12.0%", badge: "Tier 3", highlight: false },
  { tier: "Gold", range: "$5,000 - $9,999", daily: "0.45%", monthly: "13.5%", badge: "Tier 4", highlight: true },
  { tier: "Platinum", range: "$10,000 - $24,999", daily: "0.5%", monthly: "15.0%", badge: "Tier 5", highlight: true },
  { tier: "Diamond", range: "$25,000 - $49,999", daily: "0.55%", monthly: "16.5%", badge: "Tier 6", highlight: false },
  { tier: "Elite", range: "$50,000 - $99,999", daily: "0.6%", monthly: "18.0%", badge: "Tier 7", highlight: false },
  { tier: "VIP", range: "$100,000 - $249,999", daily: "0.65%", monthly: "19.5%", badge: "Tier 8", highlight: false },
  { tier: "Executive", range: "$250,000 - $499,999", daily: "0.7%", monthly: "21.0%", badge: "Tier 9", highlight: false },
  { tier: "Presidential", range: "$500,000+", daily: "0.75%", monthly: "22.5%", badge: "Tier 10", highlight: true },
];

export default function LPIPackages() {
  const [selectedAmount, setSelectedAmount] = useState(5000);

  // Calculate estimated yield
  const calculateYield = (amount) => {
    let dailyRate = 0.003;
    if (amount >= 500000) dailyRate = 0.0075;
    else if (amount >= 250000) dailyRate = 0.007;
    else if (amount >= 100000) dailyRate = 0.0065;
    else if (amount >= 50000) dailyRate = 0.006;
    else if (amount >= 25000) dailyRate = 0.0055;
    else if (amount >= 10000) dailyRate = 0.005;
    else if (amount >= 5000) dailyRate = 0.0045;
    else if (amount >= 1000) dailyRate = 0.004;
    else if (amount >= 250) dailyRate = 0.0035;

    const daily = amount * dailyRate;
    const monthly = daily * 30;
    const yearly = daily * 365;
    return { daily, monthly, yearly, percentage: (dailyRate * 100).toFixed(2) };
  };

  const currentYield = calculateYield(selectedAmount);

  return (
    <section id="lpi" className="relative py-24 bg-[#030816] text-white overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1300px] mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-4">
            Yield Optimization
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Liquidity Pool Investment <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400 bg-clip-text text-transparent">
              Packages & Daily Returns
            </span>
          </h2>

          <p className="mt-5 text-slate-300 text-base sm:text-lg">
            Earn up to 0.75% daily passive yield paid directly to your Web3 wallet. 10 tailored tiers for smart investors.
          </p>
        </div>

        {/* Interactive Yield Calculator Box */}
        <div className="mt-14 max-w-4xl mx-auto rounded-3xl bg-[#091024]/90 border border-white/10 p-8 backdrop-blur-2xl shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="w-full md:w-1/2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
                <Sparkles size={14} />
                <span>Estimate Your Earnings</span>
              </div>
              <div className="text-2xl font-black text-white">Investment Amount</div>

              <div className="mt-4">
                <div className="flex justify-between text-sm font-bold mb-2">
                  <span className="text-slate-400">Select Amount:</span>
                  <span className="text-amber-400 text-lg">${selectedAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100000"
                  step="50"
                  value={selectedAmount}
                  onChange={(e) => setSelectedAmount(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-semibold">
                  <span>$50</span>
                  <span>$10,000</span>
                  <span>$100,000+</span>
                </div>
              </div>
            </div>

            {/* Calculated Earnings Card */}
            <div className="w-full md:w-1/2 grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-center p-3 rounded-xl bg-black/40">
                <div className="text-[11px] text-slate-400 font-semibold mb-1">Daily Yield</div>
                <div className="text-lg font-black text-amber-400">${currentYield.daily.toFixed(2)}</div>
                <div className="text-[10px] text-slate-500 font-medium">({currentYield.percentage}% / day)</div>
              </div>

              <div className="text-center p-3 rounded-xl bg-black/40">
                <div className="text-[11px] text-slate-400 font-semibold mb-1">Monthly Return</div>
                <div className="text-lg font-black text-emerald-400">${currentYield.monthly.toFixed(0)}</div>
                <div className="text-[10px] text-slate-500 font-medium">(30 Days)</div>
              </div>

              <div className="text-center p-3 rounded-xl bg-black/40">
                <div className="text-[11px] text-slate-400 font-semibold mb-1">Yearly APY</div>
                <div className="text-lg font-black text-purple-400">${currentYield.yearly.toFixed(0)}</div>
                <div className="text-[10px] text-slate-500 font-medium">(365 Days)</div>
              </div>
            </div>
          </div>
        </div>

        {/* 10 Package Tiers Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 border transition-all duration-300 backdrop-blur-xl flex flex-col justify-between hover:-translate-y-1 ${
                pkg.highlight
                  ? "bg-gradient-to-b from-amber-500/15 via-[#0d162d] to-[#080f21] border-amber-500/40 shadow-[0_10px_30px_rgba(245,106,0,0.2)]"
                  : "bg-[#080e1e]/80 border-white/10 hover:border-white/20"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
                    {pkg.badge}
                  </span>
                  {pkg.highlight && (
                    <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/30">
                      POPULAR
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-black text-white">{pkg.tier}</h3>
                <div className="text-sm font-bold text-amber-400 mt-1">{pkg.range}</div>

                <div className="my-5 space-y-2 pt-4 border-t border-white/10">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-medium">Daily Yield:</span>
                    <span className="font-extrabold text-white text-sm">{pkg.daily}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-medium">Monthly Return:</span>
                    <span className="font-extrabold text-emerald-400 text-sm">{pkg.monthly}</span>
                  </div>
                </div>
              </div>

              <a
                href="https://dex.finaster.exchange"
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full py-2.5 rounded-xl font-bold text-xs text-center transition-all cursor-pointer block ${
                  pkg.highlight
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:from-amber-400 hover:to-orange-400 shadow-md"
                    : "bg-white/10 hover:bg-white/20 text-white border border-white/10"
                }`}
              >
                Invest Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
