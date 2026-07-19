import React from "react";
import { Shield, Zap, Globe, Lock, Coins } from "lucide-react";

const features = [
  {
    title: "Bank-Grade Security",
    desc: "Enterprise-level protection with multi-signature support.",
    icon: Shield,
  },
  {
    title: "Lightning Fast",
    desc: "Sub-200ms latency for trades with real-time updates.",
    icon: Zap,
  },
  {
    title: "Multi-Chain Support",
    desc: "Access 15+ blockchains including Ethereum, BNB, Polygon.",
    icon: Globe,
  },
  {
    title: "Self-Custody",
    desc: "Maintain full control. Your keys, your crypto.",
    icon: Lock,
  },
  {
    title: "Global Accessibility",
    desc: "Trade from anywhere with 24/7 availability.",
    icon: Globe,
  },
  {
    title: "Earn Rewards",
    desc: "Stake assets, provide liquidity, earn up to 12% APY.",
    icon: Coins,
  },
];

export default function WhyChooseFinaster() {
  return (
    <section id="why" className="relative py-24 bg-[#02050e] text-white overflow-hidden">
      <div className="relative z-10 max-w-[1250px] mx-auto px-6">
        {/* Section Header matching Screenshot 2 */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Why Choose Finaster
          </h2>

          <p className="mt-4 text-slate-400 text-base sm:text-lg font-medium">
            Advanced features designed for both beginners and professionals
          </p>
        </div>

        {/* 6 Feature Grid matching Screenshot 2 */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="flex flex-col items-start text-left">
                {/* Gold Outline Icon Box */}
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>

                {/* Feature Title & Description */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {feat.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed font-normal">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
