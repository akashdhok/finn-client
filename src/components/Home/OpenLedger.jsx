import React, { useEffect, useState } from "react";
import { Activity, ShieldCheck, ArrowUpRight, CheckCircle2 } from "lucide-react";

const initialTxns = [
  { country: "🇬🇧 UK", type: "LPI Deposit", amount: "$5,000 USDT", time: "Just now", status: "Verified" },
  { country: "🇩🇪 Germany", type: "NFT Staking", amount: "1,200 FIN", time: "2s ago", status: "Verified" },
  { country: "🇯🇵 Japan", type: "DEX Swap", amount: "$12,450 USDC", time: "5s ago", status: "Verified" },
  { country: "🇺🇸 USA", type: "Affiliate Payout", amount: "$850 USDT", time: "8s ago", status: "Verified" },
  { country: "🇦🇺 Australia", type: "LPI Deposit", amount: "$25,000 USDT", time: "12s ago", status: "Verified" },
  { country: "🇸🇬 Singapore", type: "NFT Mint", amount: "3,500 FIN", time: "15s ago", status: "Verified" },
];

export default function OpenLedger() {
  const [txns, setTxns] = useState(initialTxns);

  useEffect(() => {
    const countries = ["🇬🇧 UK", "🇺🇸 USA", "🇩🇪 Germany", "🇯🇵 Japan", "🇸🇬 Singapore", "🇨🇦 Canada", "🇦🇺 Australia", "🇫🇷 France"];
    const types = ["LPI Deposit", "DEX Swap", "NFT Staking", "Affiliate Payout", "Reward Claim"];

    const interval = setInterval(() => {
      const randomCountry = countries[Math.floor(Math.random() * countries.length)];
      const randomType = types[Math.floor(Math.random() * types.length)];
      const randomVal = (Math.random() * 8000 + 200).toFixed(0);
      const isCrypto = Math.random() > 0.5;
      const amount = isCrypto ? `${randomVal} FIN` : `$${Number(randomVal).toLocaleString()} USDT`;

      const newTx = {
        country: randomCountry,
        type: randomType,
        amount,
        time: "Just now",
        status: "Verified",
      };

      setTxns((prev) => [newTx, ...prev.slice(0, 5)]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="ledger" className="relative py-24 bg-[#030816] text-white overflow-hidden">
      <div className="relative z-10 max-w-[1300px] mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">
            Open Ledger Transparency
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Every Transaction Visible, <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Nothing Hidden
            </span>
          </h2>

          <p className="mt-5 text-slate-300 text-base sm:text-lg">
            Real-time open ledger tracking every deposit, payout, and swap transparently on-chain.
          </p>
        </div>

        {/* 4 Transparency Stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { label: "Total Transactions", val: "426K+" },
            { label: "Total Volume", val: "$4.2M+" },
            { label: "Active Users", val: "3,850+" },
            { label: "24h Volume", val: "$138,400" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#080e1e]/90 border border-white/10 text-center backdrop-blur-md shadow-xl"
            >
              <div className="text-3xl font-black text-white">{stat.val}</div>
              <div className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Live Stream Activity Table */}
        <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-[#091024]/90 border border-white/10 p-6 backdrop-blur-2xl shadow-2xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
              <h3 className="text-lg font-black text-white">Live Activity Stream</h3>
            </div>
            <a
              href="https://dex.finaster.exchange"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
            >
              <span>View Full Ledger</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="space-y-3">
            {txns.map((tx, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-xs transition-all hover:bg-white/10"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">{tx.country}</span>
                  <span className="text-slate-300 font-medium">{tx.type}</span>
                </div>

                <div className="flex items-center gap-6">
                  <span className="font-extrabold text-white">{tx.amount}</span>
                  <span className="text-slate-500 hidden sm:inline">{tx.time}</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 size={13} />
                    <span>{tx.status}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
