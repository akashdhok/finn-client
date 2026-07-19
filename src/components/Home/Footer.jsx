import React from "react";
import { Send, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer({ onOpenPresentation }) {
  return (
    <footer className="relative bg-[#010308] text-white pt-16 pb-12 border-t border-white/10 overflow-hidden">
      <div className="relative z-10 max-w-[1250px] mx-auto px-6">
        {/* Footer Top Columns matching Screenshot 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 flex items-center justify-center font-black text-slate-950 text-lg shadow-[0_0_15px_rgba(245,106,0,0.4)]">
                F
              </div>
              <span className="text-white font-extrabold text-lg tracking-[0.12em] uppercase">
                FINASTER
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-xs mb-5 font-medium">
              The complete crypto ecosystem. Trade, invest, and grow with Finaster.
            </p>

            <a
              href="https://t.me/FinasterExchangeBot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <Send size={15} />
            </a>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="https://dex.finaster.exchange" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>DEX Exchange</span>
                  <ExternalLink size={11} className="opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://wallet.finaster.exchange" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Web3 Wallet</span>
                  <ExternalLink size={11} className="opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://pay.finaster.exchange" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                  <span>Finaster Pay</span>
                  <ExternalLink size={11} className="opacity-60" />
                </a>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="https://dex.finaster.exchange" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="https://dex.finaster.exchange" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Whitepaper</a></li>
              <li>
                <button onClick={onOpenPresentation} className="hover:text-white transition-colors cursor-pointer text-left">
                  Presentation
                </button>
              </li>
              <li><a href="https://dex.finaster.exchange" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Events</a></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright matching Screenshot 3 */}
        <div className="pt-8 text-center text-xs text-slate-500 font-medium">
          © {new Date().getFullYear()} Finaster. All rights reserved.
        </div>
      </div>
    </footer>
  );
}