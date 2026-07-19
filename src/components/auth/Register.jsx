import React, { useState, useEffect } from "react";
import { userRegister } from "../../api/user/user.api";
import Swal from "sweetalert2";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, User, Mail, Lock, Send, Smartphone, TrendingUp, ExternalLink } from "lucide-react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slice/authSlice";
import { UserRouters } from "../../constant/router";

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    referredBy: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      // Sync full name for backend API compatibility
      updated.name = `${updated.firstName} ${updated.lastName}`.trim();
      return updated;
    });
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const ref = params.get("ref");

    if (ref) {
      setFormData((prev) => ({
        ...prev,
        referredBy: ref,
      }));
    }
  }, [location.search]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
      return Swal.fire({
        icon: "error",
        title: "Error",
        text: "Passwords do not match",
        background: "#090616",
        color: "#fff",
      });
    }

    try {
      const res = await userRegister({
        name: formData.name || `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        password: formData.password,
        referredBy: formData.referredBy,
      });

      if (res?.success) {
        dispatch(
          loginSuccess({
            user: res.data?.user || res.data,
            token: res.token,
          })
        );

        sessionStorage.setItem("token", res.token);
        sessionStorage.setItem("role", res.data?.role);
        sessionStorage.setItem("user", JSON.stringify(res.data));

        Swal.fire({
          icon: "success",
          title: "Registration Success",
          text: "Account created successfully",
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
          text: res?.message || "Registration failed",
          background: "#090616",
          color: "#fff",
        });
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Something went wrong during registration",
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

        {/* Orbit Ring Graphics */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-white/[0.04]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.03]" />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-20 w-full max-w-7xl flex items-center justify-between py-2">
        <a
          href="https://dex.finaster.exchange"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-semibold hover:bg-amber-500/20 transition-all cursor-pointer shadow-md"
        >
          <TrendingUp size={15} />
          <span>DEX Exchange</span>
          <ExternalLink size={12} className="opacity-70" />
        </a>
      </header>

      {/* Main Center Content */}
      <main className="relative z-10 w-full max-w-[460px] my-6 flex flex-col items-center">
        {/* Brand Logo Header */}
        <div
          className="cursor-pointer flex items-center gap-3 group mb-6"
          onClick={() => navigate("/")}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-orange-600 flex items-center justify-center font-black text-slate-950 text-2xl shadow-[0_0_25px_rgba(245,106,0,0.4)] group-hover:scale-105 transition-transform">
            F
          </div>
          <span className="text-white font-extrabold text-2xl tracking-[0.15em] uppercase">
            FINASTER
          </span>
        </div>

        {/* Register Form Container Card */}
        <div className="w-full rounded-3xl bg-[#090616]/95 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.85)]">
          {/* Back to Login Link */}
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors mb-4 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>Back to Login</span>
          </Link>

          {/* Banner Alert Box */}
          <div className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-4 text-center text-slate-950 shadow-lg mb-6">
            <h1 className="text-base sm:text-lg font-black tracking-tight leading-tight">
              Create Account
            </h1>
            <p className="text-xs font-semibold text-slate-950/85 mt-0.5">
              Join Finaster and start earning today
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* First Name & Last Name Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3 flex items-center gap-2.5 transition-colors">
                <User size={16} className="text-amber-400/80 shrink-0" />
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full bg-transparent text-xs sm:text-sm text-white outline-none placeholder:text-slate-500 font-medium"
                />
              </div>

              <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3 flex items-center gap-2.5 transition-colors">
                <User size={16} className="text-amber-400/80 shrink-0" />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full bg-transparent text-xs sm:text-sm text-white outline-none placeholder:text-slate-500 font-medium"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3.5 flex items-center gap-3 transition-colors">
              <Mail size={18} className="text-amber-400/80 shrink-0" />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 font-medium"
              />
            </div>

            {/* Password */}
            <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3.5 flex items-center gap-3 transition-colors">
              <Lock size={18} className="text-amber-400/80 shrink-0" />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 font-medium"
              />
            </div>

            {/* Confirm Password */}
            <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3.5 flex items-center gap-3 transition-colors">
              <Lock size={18} className="text-amber-400/80 shrink-0" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 font-medium"
              />
            </div>

            {/* Sponsor Code */}
            <div className="relative bg-[#120b24] border border-white/10 focus-within:border-amber-500/60 rounded-xl p-3.5 flex items-center gap-3 transition-colors">
              <User size={18} className="text-amber-400/80 shrink-0" />
              <input
                type="text"
                name="referredBy"
                placeholder="Sponsor Code (Required)"
                value={formData.referredBy}
                onChange={handleChange}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 font-medium"
              />
            </div>

            {/* Create Account Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black text-sm uppercase tracking-widest shadow-[0_10px_25px_rgba(245,106,0,0.4)] hover:shadow-[0_12px_30px_rgba(245,106,0,0.6)] transition-all cursor-pointer hover:scale-[1.01] active:scale-[0.99] mt-2"
            >
              CREATE ACCOUNT
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <span className="relative z-10 px-3 bg-[#090616] text-xs font-medium text-slate-500">
              Or signup with Telegram
            </span>
          </div>

          {/* Secondary Buttons: OTP Signup & Bot Signup */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href="https://t.me/FinasterExchangeBot"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-[#0d1424] border border-sky-500/30 hover:border-sky-500/60 text-sky-400 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:bg-sky-500/10"
            >
              <Smartphone size={15} />
              <span>OTP Signup</span>
            </a>

            <a
              href="https://t.me/FinasterExchangeBot"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-[#061f19] border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:bg-emerald-500/10"
            >
              <Send size={15} />
              <span>Bot Signup</span>
            </a>
          </div>

          {/* Subtext */}
          <p className="text-[11px] text-slate-400 text-center mt-3 font-medium">
            Passwordless signup via Telegram - no password needed!
          </p>

          {/* Login Link */}
          <p className="text-xs text-slate-400 text-center mt-4 font-medium">
            Already have an account?{" "}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-bold ml-1">
              Login here
            </Link>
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
          © {new Date().getFullYear()} FINASTER |{" "}
          <a href="#" className="underline hover:text-slate-300">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Register;
