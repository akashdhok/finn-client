import React, { useEffect, useState } from "react";
import { getUserDashboardStats } from "../../../api/user/user.api";
import { showLoader, hideLoader } from "../../../redux/slice/loaderSlice";
import { useDispatch } from "react-redux";
import { Users, DollarSign, Wallet, TrendingUp, UserPlus, Shield } from "lucide-react";
import BalanceCard from "./BalanceCard";
// Note: Keeping BalanceCard as is since it's an external component, 
// but it will now sit on a deep black background.

const Card = ({ title, value, sub, accentColor }) => {
  const getIcon = () => {
    if (title.toLowerCase().includes("investment")) return <Wallet size={48} />;
    if (title.toLowerCase().includes("earning")) return <DollarSign size={48} />;
    if (title.toLowerCase().includes("roi")) return <TrendingUp size={48} />;
    return <Shield size={48} />;
  };

  return (
    <div className="relative rounded-md p-8 bg-white/[0.03] border border-white/10 overflow-hidden group transition-all duration-500 hover:border-white/20">
      {/* Background Glow Effect */}
      <div 
        className="absolute -right-10 -top-10 w-40 h-40 blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
        style={{ backgroundColor: accentColor }}
      ></div>

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div className="flex justify-between items-start">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 group-hover:text-slate-300 transition-colors">
            {title}
          </p>
          <div style={{ color: accentColor }} className="opacity-50 group-hover:opacity-100 transition-opacity">
            {getIcon()}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-5xl font-black tracking-tighter text-white">
            {value}
          </h2>
          {sub && (
            <p className="text-sm mt-2 text-slate-500 font-medium">{sub}</p>
          )}
        </div>
      </div>
    </div>
  );
};

const SmallCard = ({ title, value, type }) => {
  const styles = {
    payout: { icon: <DollarSign size={18} />, color: "text-indigo-400", glow: "shadow-indigo-500/10" },
    referrals: { icon: <UserPlus size={18} />, color: "text-blue-400", glow: "shadow-blue-500/10" },
    team: { icon: <Users size={18} />, color: "text-purple-400", glow: "shadow-purple-500/10" },
    investment: { icon: <TrendingUp size={18} />, color: "text-orange-400", glow: "shadow-orange-500/10" },
    income: { icon: <DollarSign size={18} />, color: "text-emerald-400", glow: "shadow-emerald-500/10" },
    today: { icon: <Users size={18} />, color: "text-slate-300", glow: "shadow-white/5" },
  };

  const current = styles[type] || styles.today;

  return (
    <div className={`bg-white/[0.02] rounded-md p-6 border border-white/5 shadow-xl ${current.glow} hover:bg-white/[0.04] transition-all duration-300`}>
      <div className="flex justify-between items-center mb-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{title}</p>
        <div className={`${current.color} p-2 bg-white/5 rounded-xl`}>
          {current.icon}
        </div>
      </div>
      <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
    </div>
  );
};

const UserDashboard = () => {
  const [dashboardStats, setDashboardStats] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchDashboardStats = async () => {
      dispatch(showLoader());
      const res = await getUserDashboardStats();
      setDashboardStats(res?.data);
      dispatch(hideLoader());
    };
    fetchDashboardStats();
  }, [dispatch]);

  if (!dashboardStats) return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#1fc7d4] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen p-6 md:p-10 bg-[#020617] text-white">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tighter italic uppercase">
            User <span className="text-[#1fc7d4]">Dashboard</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium tracking-wide">Welcome back to your decentralized command center.</p>
        </div>
        <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-[12px] font-bold uppercase tracking-widest text-slate-400">
          Last Sync: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Primary Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BalanceCard balance={dashboardStats?.selfInvestment} />
        <Card
          title="Self Investment"
          value={`$${dashboardStats.selfInvestment}`}
          sub="Locked Assets"
          accentColor="#1fc7d4"
        />
        <Card
          title="Total Earnings"
          value={`$${dashboardStats.earnings}`}
          sub="Profit Realized"
          accentColor="#10b981"
        />
        <Card
          title="Daily ROI"
          value={`${dashboardStats.dailyROI}%`}
          sub="Yield Velocity"
          accentColor="#f59e0b"
        />
      </div>

      {/* Secondary Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mt-10">
        <SmallCard title="Total Payout" value={`$${dashboardStats.totalPayout}`} type="payout" />
        <SmallCard title="My Referrals" value={dashboardStats.myReferrals} type="referrals" />
        <SmallCard title="My Team" value={dashboardStats.myTeam} type="team" />
        <SmallCard title="Team Volume" value={`$${dashboardStats.teamInvestment}`} type="investment" />
        <SmallCard title="Referral Income" value={`$${dashboardStats.referralIncome}`} type="income" />
        <SmallCard title="Today Active" value={dashboardStats.todayReferral} type="today" />
      </div>

      {/* Overview Glass Section */}
      <div className="mt-12 group">
        <div className="relative rounded-[32px] p-8 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/10 overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
             <TrendingUp size={120} />
          </div>
          
          <h2 className="text-xl font-black uppercase tracking-widest mb-8 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#1fc7d4] animate-pulse"></span>
            Network Overview
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Staked Principal</p>
              <h3 className="text-3xl font-black text-white italic">${dashboardStats.selfInvestment}</h3>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Cumulative Yield</p>
              <h3 className="text-3xl font-black text-[#10b981] italic">${dashboardStats.earnings}</h3>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2">Network Nodes</p>
              <h3 className="text-3xl font-black text-[#7c3aed] italic">{dashboardStats.myTeam} <span className="text-[14px] text-slate-500 uppercase">Members</span></h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;