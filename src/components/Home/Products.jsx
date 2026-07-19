import React from "react";
import { BarChart3, Wallet, CreditCard, Award, Send, Bot, ArrowRight, ExternalLink } from "lucide-react";

const productsList = [
  {
    title: "DEX Exchange",
    desc: "Advanced perpetual futures trading with up to 100x leverage across 300+ trading pairs.",
    icon: BarChart3,
    linkText: "Start Trading",
    href: "https://dex.finaster.exchange",
    isExternal: true,
  },
  {
    title: "Web3 Wallet",
    desc: "Secure multi-chain wallet supporting 15+ blockchains with smart account features.",
    icon: Wallet,
    linkText: "Open Wallet",
    href: "https://wallet.finaster.exchange",
    isExternal: true,
  },
  {
    title: "Finaster Pay",
    desc: "Seamless crypto-to-fiat payment cards accepted globally in over 150+ countries.",
    icon: CreditCard,
    linkText: "Explore Pay",
    href: "https://pay.finaster.exchange",
    isExternal: true,
  },
  {
    title: "NFT Certificates",
    desc: "Digital asset certificate NFTs backed by verified smart contract security and staking yields.",
    icon: Award,
    linkText: "View NFTs",
    href: "https://dex.finaster.exchange",
    isExternal: true,
  },
  {
    title: "Telegram Bot",
    desc: "Trade, manage portfolio, and earn referral commissions directly inside Telegram.",
    icon: Send,
    linkText: "Open Bot",
    href: "https://t.me/FinasterExchangeBot",
    isExternal: true,
  },
  {
    title: "AI Assistant",
    desc: "24/7 automated DeFi support model providing instant assistance and strategy guidance.",
    icon: Bot,
    linkText: "Ask AI",
    href: "https://dex.finaster.exchange",
    isExternal: true,
  },
];

export default function Products() {
  return (
    <section id="products" className="relative py-24 bg-[#02050e] text-white overflow-hidden">
      <div className="relative z-10 max-w-[1250px] mx-auto px-6">
        {/* Section Header matching Screenshot 1 */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Our Products
          </h2>

          <p className="mt-4 text-slate-400 text-base sm:text-lg font-medium">
            Everything you need to trade, invest, and manage your crypto assets
          </p>
        </div>

        {/* Product Cards Grid matching Screenshot 1 */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productsList.map((product, idx) => {
            const Icon = product.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-2xl bg-[#090b14] border border-white/5 p-7 flex flex-col justify-between hover:border-white/15 transition-all duration-300 backdrop-blur-xl hover:-translate-y-1 shadow-lg"
              >
                <div>
                  {/* Icon Box */}
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon size={20} />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {product.title}
                  </h3>

                  <p className="mt-3 text-slate-400 text-sm leading-relaxed font-normal">
                    {product.desc}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div className="mt-8">
                  <a
                    href={product.href}
                    target={product.isExternal ? "_blank" : "_self"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>{product.linkText}</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    {product.isExternal && <ExternalLink size={11} className="opacity-70" />}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
