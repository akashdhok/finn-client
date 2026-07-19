import React, { useState, useEffect } from "react";
import { getMyReferrals } from "../../../api/user/user.api";
import TableComponent from "../../UI/TableComponent";
import { Users, Copy, Radio } from "lucide-react";
import Swal from "sweetalert2";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";
import { showLoader, hideLoader } from "../../../redux/slice/loaderSlice";
import { useDispatch } from "react-redux";

const MyReffrals = () => {
  const [referrals, setReferrals] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchReferrals = async () => {
      dispatch(showLoader());
      try {
        const response = await getMyReferrals();
        setReferrals(response?.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        dispatch(hideLoader());
      }
    };
    fetchReferrals();
  }, [dispatch]);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    Swal.fire({
      icon: "success",
      title: "Copied",
      timer: 900,
      showConfirmButton: false,
      background: "#020617",
      color: "#ffffff",
      iconColor: "#1fc7d4"
    });
  };

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Mobile", accessor: "mobile" },
    {
      header: "Referral Code",
      accessor: "referralCode",
      render: (value) => (
        <div className="flex items-center gap-2">
          <span className="font-mono text-[#1fc7d4] bg-[#1fc7d4]/10 px-3 py-1 rounded-lg text-xs border border-[#1fc7d4]/20">
            {value}
          </span>
          <button
            onClick={() => copyCode(value)}
            className="p-1.5 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-colors"
          >
            <Copy size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10 bg-[#020617] space-y-8 text-white">
      {/* Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <Radio size={16} className="text-[#1fc7d4] animate-pulse" />
             <h2 className="text-2xl font-black uppercase tracking-tighter italic">
               Network <span className="text-slate-500">Nodes</span>
             </h2>
          </div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Direct connections established through your protocol
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="relative bg-white/[0.03] border border-white/10 rounded-2xl p-6 overflow-hidden group">
          {/* Neon Accent Line */}
          <div className="absolute left-0 top-0 h-full w-1 bg-[#1fc7d4] shadow-[0_0_15px_#1fc7d4]" />
          
          <div className="flex items-center gap-5">
            <div className="p-4 bg-[#1fc7d4]/10 rounded-xl border border-[#1fc7d4]/20 text-[#1fc7d4]">
              <Users size={24} />
            </div>

            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                Total Referrals
              </p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-black text-white mt-1">
                  {referrals.length}
                </p>
                <span className="text-[#1fc7d4] text-xs font-bold">Active</span>
              </div>
            </div>
          </div>
          
          {/* Subtle Background Icon */}
          <Users className="absolute -right-4 -bottom-4 text-white/[0.02]" size={100} />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
        <TableComponent
          title="Node Directory"
          columns={columns}
          data={referrals}
          showSearch={true}
        />
      </div>

      <DashboardFooter />
    </div>
  );
};

export default MyReffrals;