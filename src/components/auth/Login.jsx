import React, { useState } from "react";
import { userLogin } from "../../api/user/user.api";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, Home, Globe, ChevronDown, Send, UserPlus, MapPin, Clock, Zap } from "lucide-react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slice/authSlice";
import { Routers, UserRouters } from "../../constant/router";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return Swal.fire({
        icon: "error",
        title: "Error",
        text: "All fields are required",
        background: "#090616",
        color: "#fff",
      });
    }

    try {
      const res = await userLogin(formData);

      if (res?.success) {
        dispatch(
          loginSuccess({
            user: res.data,
            token: res.token,
          })
        );

        sessionStorage.setItem("token", res.token);
        sessionStorage.setItem("role", res.data?.role);
        sessionStorage.setItem("user", JSON.stringify(res.data));

        Swal.fire({
          icon: "success",
          title: "Success",
          text: "Login Successful",
          background: "#090616",
          color: "#fff",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate(UserRouters.DASHBOARD);
      } else {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: res?.message || "Login failed",
          background: "#090616",
          color: "#fff",
        });
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong",
        background: "#090616",
        color: "#fff",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#05030f] text-white flex flex-col justify-between items-center p-4 sm:p-6 overflow-hidden font-sans selection:bg-amber-500/30">
      {/* Starry Sky & Orbit Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-900/15 rounded-full blur-[160px]" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-indigo-900/15 rounded-full blur-[160px]" />
        
        {/* Subtle Orbit Line Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/[0.04]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.03]" />
      </div>

      {/* Floating Lightning Bolt Accent */}
      <div className="absolute bottom-16 right-16 sm:right-24 text-amber-400 opacity-80 pointer-events-none filter drop-shadow-[0_0_20px_rgba(251,191,36,0.6)] animate-pulse">
        <Zap size={72} className="fill-amber-400 stroke-amber-300 rotate-12" />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-20 w-full max-w-7xl flex items-center justify-between py-2">
        <button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md text-white text-xs font-semibold hover:bg-white/10 transition-all cursor-pointer shadow-md"
        >
          <Home size={15} />
          <span>Home</span>
        </button>

        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md text-white text-xs font-semibold hover:bg-white/10 transition-all cursor-pointer shadow-md">
          <Globe size={15} />
          <span>🇺🇸 EN</span>
          <ChevronDown size={14} className="text-slate-400" />
        </button>
      </header>

      {/* Main Center Content */}
      <main className="relative z-10 w-full max-w-md my-8 flex flex-col items-center">
        {/* Brand Logo Header */}
        <div
          className="cursor-pointer flex items-center gap-3 group mb-2"
          onClick={() => navigate("/")}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 flex items-center justify-center font-black text-slate-950 text-2xl shadow-[0_0_25px_rgba(245,106,0,0.4)] group-hover:scale-105 transition-transform">
            F
          </div>
          <span className="text-white font-extrabold text-2xl tracking-[0.15em] uppercase">
            FINASTER
          </span>
        </div>

        {/* Location & Time Info */}
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400 mb-6">
          <span className="flex items-center gap-1">
            <MapPin size={12} className="text-amber-400" />
            <span>Tokyo, Japan</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1">
            <Clock size={12} className="text-amber-400" />
            <span>23:16 JST</span>
          </span>
        </div>

        {/* Login Form Container Card */}
        <div className="w-full rounded-3xl bg-[#090616]/95 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
          {/* Banner Alert Box */}
          <div className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-4 text-center text-slate-950 shadow-lg mb-6">
            <h1 className="text-base sm:text-lg font-black tracking-tight leading-tight">
              Authorized Access Only
            </h1>
            <p className="text-xs font-semibold text-slate-950/85 mt-0.5">
              Please sign in to verify your identity
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3.5 flex items-center gap-3 transition-colors">
              <Mail size={18} className="text-amber-400/80 shrink-0" />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 font-medium"
              />
            </div>

            {/* Password Field */}
            <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3.5 flex items-center gap-3 transition-colors">
              <Lock size={18} className="text-amber-400/80 shrink-0" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 font-medium"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-xs pt-1 pb-1">
              <label className="flex items-center gap-2 text-slate-300 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-amber-500 rounded border-white/10 bg-white/5 w-4 h-4 cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <Link
                to={Routers.FORGATE_PASSWORD}
                className="text-amber-400 hover:text-amber-300 font-bold transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-sm uppercase tracking-widest shadow-[0_10px_25px_rgba(245,106,0,0.4)] hover:shadow-[0_12px_30px_rgba(245,106,0,0.6)] transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
            >
              LOGIN
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <span className="relative z-10 px-3 bg-[#090616] text-xs font-medium text-slate-500">
              or
            </span>
          </div>

          {/* Secondary Buttons: Telegram & Signup */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://t.me/FinasterExchangeBot"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 px-4 rounded-xl bg-[#0d1424] border border-sky-500/30 hover:border-sky-500/60 text-sky-400 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer hover:bg-sky-500/10"
            >
              <Send size={15} />
              <span>Telegram</span>
            </a>

            <Link
              to="/register"
              className="py-3 px-4 rounded-xl bg-[#061f19] border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer hover:bg-emerald-500/10"
            >
              <UserPlus size={15} />
              <span>Signup</span>
            </Link>
          </div>

          {/* New User Subtext */}
          <p className="text-xs text-slate-400 text-center mt-5 font-medium">
            New user? Create an account to get started
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex flex-col items-center gap-3 py-4 text-center">
        <a
          href="https://t.me/FinasterExchangeBot"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_15px_rgba(245,106,0,0.3)]"
        >
          <Send size={15} />
        </a>

        <div className="text-xs text-slate-500 font-medium">
          © {new Date().getFullYear()} FINASTER | Shibuya, Tokyo, Japan |{" "}
          <a href="#" className="underline hover:text-slate-300">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Login;