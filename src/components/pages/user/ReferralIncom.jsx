import React, { useEffect, useState } from "react";
import { getUserReferralHistory } from "../../../api/user/user.api";
import TableComponent from "../../UI/TableComponent";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";
import { showLoader, hideLoader } from "../../../redux/slice/loaderSlice";
import { useDispatch } from "react-redux";
import { IndianRupee, TrendingUp, DollarSign, Wallet } from "lucide-react";

const ReferralIncome = () => {
  const [referralHistory, setReferralHistory] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchReferralHistory = async () => {
      dispatch(showLoader());
      try {
        const res = await getUserReferralHistory();
        setReferralHistory(res?.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        dispatch(hideLoader());
      }
    };

    fetchReferralHistory();
  }, [dispatch]);

  // 🔥 Optimized Obsidian Columns
  const columns = [
    {
      header: "Source_Node",
      accessor: "fromUserId",
      render: (user) => (
        <div className="flex flex-col">
          <p className="text-[13px] font-bold text-white group-hover:text-[#1fc7d4] transition-colors">
            {user?.name || "Anonymous_Node"}
          </p>
          <p className="text-[10px] font-mono text-slate-500">{user?.email}</p>
        </div>
      ),
    },
    {
      header: "Depth_Level",
      accessor: "level",
      render: (value) => (
        <span className="px-2.5 py-0.5 text-[10px] font-black rounded border border-white/5 bg-white/5 text-slate-400">
          LVL_{value}
        </span>
      ),
    },
    {
      header: "Asset_Value",
      accessor: "investment",
      render: (val) => (
        <span className="font-mono text-slate-300">${val.toLocaleString()}</span>
      ),
    },
    {
      header: "Yield_Amount",
      accessor: "amount",
      render: (val) => (
        <div className="flex items-center gap-1.5">
          <span className="text-emerald-400 font-black text-sm">$ {val.toLocaleString()}</span>
          <TrendingUp size={12} className="text-emerald-500/50" />
        </div>
      ),
    },
    {
      header: "ROI_%",
      accessor: "percentage",
      render: (val) => (
        <span className="text-[11px] font-bold text-emerald-500/80 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10">
          {val}%
        </span>
      ),
    },
    {
      header: "Timestamp",
      accessor: "date",
      render: (val) => (
        <span className="text-[11px] font-mono text-slate-500">
          {new Date(val).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10 bg-[#020617] space-y-8 text-white">
      {/* HEADER */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Wallet size={18} className="text-[#1fc7d4]" />
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">
            Revenue <span className="text-slate-500">Streams</span>
          </h2>
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
          Real-time dividend distribution from network activity
        </p>
      </div>

      {/* TOTAL INCOME CARD */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
          {/* Emerald Profit Glow */}
          <div className="absolute left-0 top-0 h-full w-1 bg-emerald-500 shadow-[0_0_15px_#10b981]" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-500">
                <DollarSign size={24} />
              </div>

              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                  Cumulative Yield
                </p>
                <p className="text-3xl font-black text-white mt-1 flex items-center gap-2">
                  <span className="text-emerald-500 text-xl font-medium">$</span>
                  {referralHistory.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString()}
                </p>
              </div>
            </div>
            <TrendingUp className="text-emerald-500/30 group-hover:text-emerald-500 transition-colors" size={32} />
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
             <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em]">Live Tracking Enabled</span>
             <span className="text-[10px] font-bold text-emerald-500">+ ACTIVE</span>
          </div>
        </div>
      </div>

      {/* DATA TABLE */}
      <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
        <TableComponent
          title="Profit_Ledger"
          columns={columns}
          data={referralHistory}
          showSearch={true}
        />
      </div>

      <DashboardFooter />
    </div>
  );
};

export default ReferralIncome;