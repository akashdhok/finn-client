import React, { useState, useEffect } from "react";
import { getMyDownline } from "../../../api/user/user.api";
import TableComponent from "../../UI/TableComponent";
import { Users, Share2, Activity } from "lucide-react";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";
import { showLoader, hideLoader } from "../../../redux/slice/loaderSlice";
import { useDispatch } from "react-redux";

const MyDownline = () => {
  const [downlines, setDownlines] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchDownlines = async () => {
      dispatch(showLoader());
      try {
        const response = await getMyDownline();
        setDownlines(response?.data?.downline || []);
      } catch (err) {
        console.error(err);
      } finally {
        dispatch(hideLoader());
      }
    };
    fetchDownlines();
  }, [dispatch]);

  /* 🔥 Optimized Table Columns */
  const columns = [
    { header: "Operator_Name", accessor: "name" },
    { header: "Access_Email", accessor: "email" },
    {
      header: "Protocol_Code",
      accessor: "referralCode",
      render: (value) => (
        <span className="font-mono text-[#1fc7d4] bg-[#1fc7d4]/10 border border-[#1fc7d4]/20 px-3 py-1 rounded-lg text-[11px] shadow-[0_0_10px_rgba(31,199,212,0.1)]">
          {value}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10 bg-[#020617] space-y-8 text-white">
      
      {/* HEADER: Section Title */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Share2 size={18} className="text-[#1fc7d4]" />
          <h2 className="text-2xl font-black uppercase tracking-tighter italic">
            Network <span className="text-slate-500">Hierarchy</span>
          </h2>
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
          Sub-level protocols connected to your node
        </p>
      </div>

      {/* STATS: High-Tech Data Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:border-[#1fc7d4]/30 transition-all duration-500">
          
          {/* Neon Scanner Effect */}
          <div className="absolute left-0 top-0 h-full w-1 bg-[#1fc7d4] shadow-[0_0_15px_#1fc7d4]" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="p-4 bg-[#1fc7d4]/10 rounded-xl border border-[#1fc7d4]/20 text-[#1fc7d4]">
                <Users size={24} />
              </div>

              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                  Active Downlines
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-black text-white leading-none">
                    {downlines.length}
                  </p>
                  <Activity size={12} className="text-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>
            
            <div className="text-right">
                <p className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  ONLINE
                </p>
            </div>
          </div>

          {/* Background Decorative Element */}
          <Share2 className="absolute -right-6 -bottom-6 text-white/[0.02]" size={120} />
        </div>
      </div>

      {/* TABLE: The Node Directory */}
      <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl">
        <TableComponent
          title="Downline_Directory"
          columns={columns}
          data={downlines}
          showSearch={true}
        />
      </div>

      <DashboardFooter />
    </div>
  );
};

export default MyDownline;