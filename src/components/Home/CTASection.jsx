import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="relative py-28 bg-[#02050e] text-white overflow-hidden flex flex-col items-center justify-center">
      {/* Soft Ambient Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Floating 3D Geometric Accents matching Screenshot 3 */}
      <div className="absolute top-10 left-[15%] w-8 h-8 bg-amber-500/20 rotate-45 rounded-sm border border-amber-500/30 blur-[1px] animate-bounce pointer-events-none" />
      <div className="absolute top-20 right-[15%] w-12 h-12 bg-teal-500/20 rotate-12 border border-teal-500/30 blur-[1px] pointer-events-none" />
      <div className="absolute bottom-12 left-[10%] w-10 h-10 bg-purple-500/20 rotate-45 border border-purple-500/30 blur-[1px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Title matching Screenshot 3 */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Ready to Start Trading?
        </h2>

        {/* Subtitle */}
        <p className="mt-5 text-slate-400 text-base sm:text-lg font-medium">
          Join thousands of traders who trust Finaster for their crypto journey
        </p>

        {/* Action Buttons matching Screenshot 3 */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate("/register")}
            className="h-13 px-8 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-extrabold text-base shadow-[0_10px_30px_rgba(245,106,0,0.35)] hover:shadow-[0_12px_35px_rgba(245,106,0,0.5)] transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.03] active:scale-[0.97]"
          >
            <span>Create Account</span>
            <ArrowRight size={18} />
          </button>

          <a
            href="https://dex.finaster.exchange"
            target="_blank"
            rel="noopener noreferrer"
            className="h-13 px-8 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-teal-500/40 text-teal-400 font-bold text-base backdrop-blur-md transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.03] active:scale-[0.97]"
          >
            <span>Launch DEX</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
