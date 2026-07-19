import React from "react";
import { Shield, Coins, Zap } from "lucide-react"; // Swapped Beef for Zap for a techier feel

const stats = [
  {
    id: 1,
    value: "75%",
    label: "Security",
    icon: <Shield size={38} strokeWidth={2} />,
    color: "#1fc7d4",
    glow: "shadow-[0_0_20px_rgba(31,199,212,0.3)]",
  },
  {
    id: 2,
    value: "150%",
    label: "Transparency",
    icon: <Coins size={38} strokeWidth={2} />,
    color: "#f3d38c",
    glow: "shadow-[0_0_20px_rgba(243,211,140,0.3)]",
  },
  {
    id: 3,
    value: "220%",
    label: "Efficiency",
    icon: <Zap size={38} strokeWidth={2} />,
    color: "#7c3aed",
    glow: "shadow-[0_0_20px_rgba(124,58,237,0.3)]",
  },
];

const Grow = () => {
  return (
    <section
      className="relative min-h-[640px] md:min-h-[750px] bg-fixed bg-center bg-cover overflow-hidden"
      style={{ backgroundImage: "url('/back11.jpg')" }}
    >
      {/* Absolute Black Overlay with Gradient Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/95 via-[#020617]/80 to-[#020617] z-0"></div>

      {/* Cybernetic Accent Glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#1fc7d4]/10 blur-[130px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#7c3aed]/10 blur-[130px] rounded-full"></div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-10 lg:px-16 min-h-[640px] md:min-h-[750px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center w-full">
          
          {/* LEFT CONTENT */}
          <div className="max-w-[650px] pt-12 lg:pt-0">
            <div className="inline-flex items-center gap-2 mb-6 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.3em] text-[#1fc7d4]">
              Institutional Grade
            </div>
            
            <h1 className="text-[48px] md:text-[72px] lg:text-[84px] font-black leading-[0.95] mb-8 text-white tracking-tighter">
              Grow Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40">
                Digital Capital
              </span>
            </h1>

            <p className="text-slate-400 text-[18px] md:text-[21px] leading-relaxed mb-12 max-w-[580px]">
              Advanced financial architecture designed for the next generation of asset management. 
              Secure, transparent, and built for maximum throughput.
            </p>

            <button className="group relative inline-flex items-center justify-center h-16 px-12 rounded-full bg-white text-[#020617] text-[13px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              White Paper
              <div className="absolute inset-0 rounded-full border border-white/20 scale-110 group-hover:scale-100 transition-transform" />
            </button>
          </div>

          {/* RIGHT STATS */}
          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-6 text-center w-full">

              {stats.map((item) => (
                <div
                  key={item.id}
                  className="group relative flex flex-col items-center p-8 rounded-[35px] bg-black/40 backdrop-blur-2xl border border-white/5 shadow-2xl transition-all duration-500 hover:border-white/20 hover:-translate-y-3"
                >
                  {/* Top Edge Glow */}
                  <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  
                  {/* ICON - Dark Theme */}
                  <div
                    className={`mb-8 flex items-center justify-center w-[90px] h-[90px] rounded-[24px] bg-[#0f172a] border border-white/10 transition-all duration-500 group-hover:scale-110 ${item.glow}`}
                    style={{ color: item.color }}
                  >
                    {item.icon}
                  </div>

                  {/* VALUE */}
                  <h3 className="text-[40px] md:text-[45px] font-black leading-none mb-3 text-white tracking-tight">
                    {item.value}
                  </h3>

                  {/* LABEL */}
                  <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-300 transition-colors">
                    {item.label}
                  </p>

                  {/* Background Decoration */}
                  <div className="absolute -bottom-2 opacity-0 group-hover:opacity-100 transition-opacity text-[60px] font-black text-white/[0.03] select-none pointer-events-none">
                    {item.label.substring(0, 3)}
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      {/* Extreme Bottom Blackout Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#020617] to-transparent z-[2]" />
    </section>
  );
};

export default Grow;