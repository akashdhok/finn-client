import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const slides = [
  {
    text: "The architectural integrity of this platform is unmatched. We've scaled our operations by 300% without a single millisecond of downtime.",
    name: "Alice Adams",
    role: "Lead Engineer",
    avatar: "/alice.png",
    bg: "/bg1.jpg",
  },
  {
    text: "Integrating the token system was seamless. The UI feels like it's from a decade into the future, but it works perfectly today.",
    name: "John Doe",
    role: "Full Stack Developer",
    avatar: "/boy.png",
    bg: "/bg1.jpg",
  },
];

const SliderSection = () => {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex(index === 0 ? slides.length - 1 : index - 1);
  };

  const next = () => {
    setIndex(index === slides.length - 1 ? 0 : index + 1);
  };

  return (
    <section
      className="relative min-h-[750px] w-full overflow-hidden bg-[#020617] text-white flex items-center"
    >
      {/* Dynamic Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-center bg-cover opacity-20 transition-all duration-700 scale-105"
        style={{ backgroundImage: `url(${slides[index].bg})`, mixBlendMode: 'overlay' }}
      ></div>

      {/* Deep Void Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#020617]/80 to-[#020617] z-[1]"></div>

      {/* High-Tech Glow Effects */}
      <div className="absolute top-[-5%] left-[-5%] w-[400px] h-[400px] bg-[#1fc7d4]/10 blur-[130px] rounded-full z-[1]"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-[400px] h-[400px] bg-[#7c3aed]/10 blur-[130px] rounded-full z-[1]"></div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Navigation - Left */}
          <button
            onClick={prev}
            className="hidden md:flex w-16 h-16 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl items-center justify-center text-white hover:text-[#1fc7d4] hover:border-[#1fc7d4]/50 hover:bg-[#1fc7d4]/5 transition-all duration-500 group"
          >
            <ChevronLeft size={32} className="group-hover:-translate-x-1 transition-transform" />
          </button>

          {/* Testimonial Content Card */}
          <div className="flex-1 max-w-4xl text-center">
            
            {/* Quote Icon Decoration */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-[#1fc7d4] blur-2xl opacity-20"></div>
                <Quote size={48} className="text-[#1fc7d4] relative z-10 opacity-50" />
              </div>
            </div>

            {/* Avatar with Neon Rings */}
            <div className="inline-flex items-center justify-center mb-10">
              <div className="relative p-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-[0_0_40px_rgba(31,199,212,0.15)]">
                <div className="absolute inset-0 rounded-full border border-[#1fc7d4]/30 animate-pulse"></div>
                <img
                  src={slides[index].avatar}
                  alt={slides[index].name}
                  className="relative z-10 w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-white/20 shadow-2xl"
                />
              </div>
            </div>

            {/* Quote Text */}
            <div className="mb-10 min-h-[160px] md:min-h-[200px] flex items-center">
               <p className="text-[24px] md:text-[36px] leading-[1.6] font-medium tracking-tight bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent italic">
                “{slides[index].text}”
              </p>
            </div>

            {/* Identity Block */}
            <div className="space-y-3">
              <h3 className="text-white text-[24px] md:text-[28px] font-black tracking-tighter uppercase">
                {slides[index].name}
              </h3>
              <div className="inline-block px-4 py-1 rounded-full border border-[#1fc7d4]/30 bg-[#1fc7d4]/5 text-[#1fc7d4] text-[12px] font-black uppercase tracking-[0.4em]">
                {slides[index].role}
              </div>
            </div>

            {/* Mobile Navigation Controls */}
            <div className="flex md:hidden items-center justify-center gap-6 mt-12">
                <button onClick={prev} className="p-4 rounded-full border border-white/10 bg-white/5">
                    <ChevronLeft size={24} />
                </button>
                <button onClick={next} className="p-4 rounded-full border border-white/10 bg-white/5">
                    <ChevronRight size={24} />
                </button>
            </div>
          </div>

          {/* Navigation - Right */}
          <button
            onClick={next}
            className="hidden md:flex w-16 h-16 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl items-center justify-center text-white hover:text-[#1fc7d4] hover:border-[#1fc7d4]/50 hover:bg-[#1fc7d4]/5 transition-all duration-500 group"
          >
            <ChevronRight size={32} className="group-hover:translate-x-1 transition-transform" />
          </button>

        </div>
      </div>

      {/* Bottom Visual Divider */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
};

export default SliderSection;