import React from "react";
import { Bell, LogOut, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../redux/slice/authSlice";
import { useNavigate } from "react-router-dom";

const DashboardHeader = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <div className="w-full bg-[#020617]/80 backdrop-blur-xl border-b sm:ml-0 ml-10 border-white/5 px-6 md:px-10 py-4 flex items-center justify-between sticky top-0 z-[100]">
      <div>
        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-0.5">
          Access Granted:{" "}
          <span className="text-white/80">{user?.name || "Protocol_User"}</span>
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 pl-6 border-l border-white/10 group cursor-pointer">
          <div className="relative">
            {user?.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt="profile"
                className="w-10 h-10 rounded-xl border border-white/10 group-hover:border-[#1fc7d4]/50 object-cover transition-all"
              />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1fc7d4]/20 to-[#7c3aed]/20 border border-white/10 flex items-center justify-center font-black text-white text-sm group-hover:border-[#1fc7d4]/50 transition-all">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
            )}
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#020617]"></div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center w-10 h-10 rounded-xl 
          bg-white/5 text-slate-400 hover:text-red-500
          border border-white/10 hover:border-red-500/50 
          hover:bg-red-500/5 transition-all duration-300 group"
          title="Terminate Session"
        >
          <LogOut
            size={18}
            className="group-hover:-translate-x-0.5 transition-transform"
          />
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
