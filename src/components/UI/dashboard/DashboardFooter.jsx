import React from "react";
import { Cpu, ShieldCheck } from "lucide-react";

const DashboardFooter = () => {
  return (
    <footer className="mt-auto border-t border-white/5 bg-transparent px-6 py-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* LEFT: Branding & Legal */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-[#1fc7d4]/10 border border-[#1fc7d4]/20 rounded text-[10px] font-bold text-[#1fc7d4] uppercase tracking-tighter">
            <ShieldCheck size={12} />
            Secure_Session
          </div>
          <p className="text-[11px] font-medium text-slate-500 uppercase tracking-widest">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-black italic">CRIPTIC</span>
            <span className="hidden sm:inline"> // End_to_End_Encryption</span>
          </p>
        </div>

        {/* RIGHT: System Status */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              Core_Systems: <span className="text-emerald-500">Operational</span>
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-2 text-slate-600">
            <Cpu size={14} />
            <p className="text-[10px] font-bold uppercase tracking-widest">
              v1.0.4-stable
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default DashboardFooter;