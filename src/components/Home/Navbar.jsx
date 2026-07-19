import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  TrendingUp,
  LayoutGrid,
  BarChart3,
  Wallet,
  CreditCard,
  Image as ImageIcon,
  Sparkles,
  Layers,
  FileText,
  BookOpen,
} from "lucide-react";

export default function Navbar({ onOpenPresentation }) {
  const [active, setActive] = useState("Home");
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const menu = [
    { name: "Home", hasDropdown: false },
    {
      name: "Platform",
      hasDropdown: true,
      items: [
        {
          label: "DEX Exchange",
          desc: "Trade perpetuals with up to 100x leverage",
          href: "https://dex.finaster.exchange",
          isExternal: true,
          icon: TrendingUp,
          iconStyle: "bg-amber-500/10 text-amber-400 border-amber-500/30",
        },
        {
          label: "Dashboard",
          desc: "Manage investments & track earnings",
          route: "/login",
          isExternal: false,
          icon: LayoutGrid,
          iconStyle: "bg-blue-500/10 text-blue-400 border-blue-500/30",
        },
        {
          label: "Open Ledger",
          desc: "Transparent on-chain transaction history",
          href: "https://dex.finaster.exchange",
          isExternal: true,
          icon: BarChart3,
          iconStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
        },
      ],
    },
    {
      name: "Products",
      hasDropdown: true,
      items: [
        {
          label: "Web3 Wallet",
          desc: "Multi-chain wallet with smart accounts",
          href: "https://wallet.finaster.exchange",
          isExternal: true,
          icon: Wallet,
          iconStyle: "bg-purple-500/10 text-purple-400 border-purple-500/30",
        },
        {
          label: "Finaster Pay",
          desc: "Global payments & instant settlements",
          href: "https://pay.finaster.exchange",
          isExternal: true,
          icon: CreditCard,
          iconStyle: "bg-amber-500/10 text-amber-400 border-amber-500/30",
        },
        {
          label: "NFT Marketplace",
          desc: "Create, buy & sell digital collectibles",
          href: "https://dex.finaster.exchange",
          isExternal: true,
          icon: ImageIcon,
          iconStyle: "bg-pink-500/10 text-pink-400 border-pink-500/30",
        },
      ],
    },
    {
      name: "Resources",
      hasDropdown: true,
      items: [
        {
          label: "Presentation",
          desc: "Platform overview & vision deck",
          action: "presentation",
          isExternal: false,
          icon: Sparkles,
          iconStyle: "bg-amber-500/10 text-amber-400 border-amber-500/30",
        },
        {
          label: "Presentation V2",
          desc: "Interactive modular slide deck",
          action: "presentation",
          isExternal: false,
          icon: Layers,
          iconStyle: "bg-purple-500/10 text-purple-400 border-purple-500/30",
        },
        {
          label: "Whitepaper",
          desc: "Technical documentation & tokenomics",
          href: "https://dex.finaster.exchange",
          isExternal: true,
          icon: FileText,
          iconStyle: "bg-teal-500/10 text-teal-400 border-teal-500/30",
        },
        {
          label: "Techpreneur",
          desc: "Events, workshops & community",
          href: "https://t.me/FinasterExchangeBot",
          isExternal: true,
          icon: BookOpen,
          iconStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
        },
      ],
    },
  ];

  const handleItemClick = (item) => {
    setOpenDropdown(null);
    setMobileOpen(false);

    if (item.route) {
      navigate(item.route);
      return;
    }

    if (item.isExternal && item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }

    if (item.action === "presentation") {
      navigate("/presentation");
      onOpenPresentation && onOpenPresentation();
      return;
    }

    if (item.action && item.action.startsWith("scroll-")) {
      const targetId = item.action.replace("scroll-", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        {/* Top-Left Glowing Accent Line from Screenshot */}
        <div className="absolute top-0 left-0 w-64 h-[2px] bg-gradient-to-r from-teal-400 via-amber-400 to-transparent shadow-[0_0_10px_rgba(45,212,191,0.8)] z-50" />

        {/* Dark Glassmorphism Overlay */}
        <div className="absolute inset-0 bg-[#02050e]/80 backdrop-blur-xl border-b border-white/5" />

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div
            className="cursor-pointer flex items-center gap-3 group"
            onClick={() => navigate("/")}
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 flex items-center justify-center font-black text-slate-950 text-xl shadow-[0_0_20px_rgba(245,106,0,0.4)] group-hover:scale-105 transition-transform">
              F
            </div>
            <span className="text-white font-extrabold text-xl tracking-[0.12em] uppercase">
              FINASTER
            </span>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {menu.map((menuItem) => {
              const isItemActive = active === menuItem.name || openDropdown === menuItem.name;

              return (
                <li
                  key={menuItem.name}
                  className="relative"
                  onMouseEnter={() => menuItem.hasDropdown && setOpenDropdown(menuItem.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    onClick={() => {
                      setActive(menuItem.name);
                      if (!menuItem.hasDropdown) {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={`relative flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 py-2 cursor-pointer ${
                      isItemActive ? "text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span>{menuItem.name}</span>
                    {menuItem.hasDropdown && (
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          openDropdown === menuItem.name ? "rotate-180 text-amber-400" : "text-slate-400"
                        }`}
                      />
                    )}

                    {/* Active Underline Bar from Screenshot */}
                    {isItemActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 rounded-full shadow-[0_0_8px_rgba(251,191,36,0.6)]" />
                    )}
                  </button>

                  {/* Dropdown Box matching Screenshot 1, 2, 3 */}
                  {menuItem.hasDropdown && openDropdown === menuItem.name && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80">
                      {/* Top Arrow Indicator Pointer */}
                      <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0b101c] border-t border-l border-white/10 rotate-45 z-10" />

                      <div className="relative z-20 rounded-2xl border border-white/10 bg-[#0b101c]/95 backdrop-blur-2xl p-2.5 shadow-[0_25px_60px_rgba(0,0,0,0.95)] space-y-1">
                        {menuItem.items?.map((item, i) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={i}
                              onClick={() => handleItemClick(item)}
                              className="group p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-all duration-200 flex items-start gap-3.5"
                            >
                              {/* Icon Badge Container */}
                              <div
                                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform ${item.iconStyle}`}
                              >
                                <Icon size={18} />
                              </div>

                              {/* Label & Description */}
                              <div className="flex-1">
                                <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-1">
                                  <span>{item.label}</span>
                                  {item.isExternal && (
                                    <ExternalLink size={11} className="opacity-60 text-slate-400" />
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-400 leading-snug mt-0.5 font-normal">
                                  {item.desc}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-5">
            <button
              onClick={() => navigate("/login")}
              className="text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Sign In
            </button>

            <a
              href="https://dex.finaster.exchange"
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-[0_4px_20px_rgba(245,106,0,0.35)] hover:shadow-[0_6px_25px_rgba(245,106,0,0.5)] transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] flex items-center gap-1.5"
            >
              <span>Launch DEX</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#02050e]/95 backdrop-blur-2xl pt-24 px-6 lg:hidden overflow-y-auto pb-12">
          <ul className="space-y-4">
            {menu.map((menuItem) => (
              <li key={menuItem.name} className="border-b border-white/5 pb-3">
                <div className="text-white font-bold text-base py-2">
                  {menuItem.name}
                </div>
                {menuItem.items && (
                  <div className="pl-2 space-y-2 mt-1">
                    {menuItem.items.map((sub, idx) => {
                      const Icon = sub.icon;
                      return (
                        <div
                          key={idx}
                          onClick={() => handleItemClick(sub)}
                          className="text-xs text-slate-300 py-2 px-3 rounded-lg bg-white/5 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            <Icon size={14} className="text-amber-400" />
                            <span>{sub.label}</span>
                          </div>
                          {sub.isExternal && <ExternalLink size={12} className="text-slate-500" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileOpen(false);
                navigate("/login");
              }}
              className="w-full py-3 rounded-xl border border-white/10 text-white font-bold text-center cursor-pointer"
            >
              Sign In
            </button>
            <a
              href="https://dex.finaster.exchange"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-center"
            >
              Launch DEX
            </a>
          </div>
        </div>
      )}
    </>
  );
}