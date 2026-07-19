import React from "react";

const features = [
  {
    id: 1,
    image: "/db.png",
    title: "Virtual Database",
    text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa cum",
    accent: "from-[#1fc7d4] to-[#7ee7ef]",
    glow: "bg-[#1fc7d4]/30",
  },
  {
    id: 2,
    image: "/mon.png",
    title: "Secured Money",
    text: "Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet.",
    accent: "from-[#7c3aed] to-[#a78bfa]",
    glow: "bg-[#7c3aed]/40",
  },
  {
    id: 3,
    image: "/leg.png",
    title: "Smart Integration",
    text: "Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet.",
    accent: "from-[#1fc7d4] to-[#7c3aed]",
    glow: "bg-[#1fc7d4]/30",
  },
];

const Services = () => {
  return (
    <section className="relative overflow-hidden bg-[#030712] text-white py-10">
      {/* Background Tech Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] to-[#030712]" />

        {/* Dynamic Neon Orbs */}
        <div
          className="absolute inset-0 opacity-[0.2]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 18%, rgba(31,199,212,0.2) 0%, transparent 35%), radial-gradient(circle at 80% 78%, rgba(124,58,237,0.15) 0%, transparent 35%)",
          }}
        />

        {/* Structural Grid Lines */}
        <div className="absolute inset-0 max-w-[1380px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="h-full grid grid-cols-4">
            <div className="border-r border-white/5 h-full"></div>
            <div className="border-r border-white/5 h-full"></div>
            <div className="border-r border-white/5 h-full"></div>
            <div className="h-full"></div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1380px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {features.map((item, index) => (
            <div
              key={item.id}
              className={`group relative flex flex-col items-center text-center px-6 md:px-8 lg:px-10 py-20 md:py-24 ${
                index !== features.length - 1
                  ? "md:border-r md:border-white/5"
                  : ""
              }`}
            >
              {/* Glassmorphism Hover Card */}
              <div className="pointer-events-none absolute inset-x-4 top-8 bottom-8 rounded-[40px] bg-white/[0.02] opacity-0 scale-[0.96] transition-all duration-500 group-hover:bg-white/[0.05] group-hover:opacity-100 group-hover:scale-100 group-hover:shadow-[0_40px_100px_rgba(0,0,0,0.4)] group-hover:backdrop-blur-2xl border border-white/5" />

              {/* Floating Background Glow */}
              <div className="pointer-events-none absolute inset-x-10 top-10 h-[220px] rounded-full opacity-0 blur-[80px] scale-75 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100">
                <div className={`w-full h-full rounded-full ${item.glow}`} />
              </div>

              {/* Icon Container */}
              <div className="relative z-10 mb-12">
                <div className="relative flex items-center justify-center w-[140px] h-[140px] md:w-[160px] md:h-[160px] rounded-full transition-all duration-500 group-hover:-translate-y-6 group-hover:scale-[1.1]">
                  <div className="absolute inset-0 rounded-full bg-[#0f172a] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10" />
                  
                  {/* Internal Glow Ring */}
                  <div className={`absolute inset-[15px] rounded-full border border-white/5 group-hover:border-[#1fc7d4]/30 transition-all duration-500`} />
                  
                  {/* Decorative Neon Dots */}
                  <div className="absolute -right-1 top-6 w-3 h-3 rounded-full bg-[#1fc7d4] shadow-[0_0_15px_#1fc7d4] opacity-0 transition-all duration-500 group-hover:opacity-100" />
                  <div className="absolute left-1 bottom-8 w-2 h-2 rounded-full bg-[#7c3aed] shadow-[0_0_15px_#7c3aed] opacity-0 transition-all duration-700 group-hover:opacity-100" />

                  <img
                    src={item.image}
                    alt={item.title}
                    className="relative z-10 w-[80px] h-[80px] md:w-[95px] md:h-[95px] object-contain brightness-125 transition-all duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Text Content */}
              <h2 className="relative z-10 text-[32px] md:text-[40px] lg:text-[48px] font-black leading-tight mb-6 tracking-tight text-white transition-all duration-500 group-hover:-translate-y-1">
                {item.title}
              </h2>

              <p className="relative z-10 text-slate-400 text-[16px] md:text-[18px] leading-8 max-w-[340px] transition-all duration-500 group-hover:text-slate-200">
                {item.text}
              </p>

              {/* Animated Accent Line */}
              <div className="relative z-10 mt-10 h-[3px] w-12 overflow-hidden rounded-full bg-white/10 transition-all duration-500 group-hover:w-28 group-hover:-translate-y-2">
                <div
                  className={`h-full w-full rounded-full bg-gradient-to-r ${item.accent} shadow-[0_0_20px_rgba(31,199,212,0.5)]`}
                />
              </div>

              {/* Edge Light Effect */}
              <div className="pointer-events-none absolute inset-x-12 top-8 h-px bg-gradient-to-r from-transparent via-[#1fc7d4]/40 to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;