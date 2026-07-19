import React, { useEffect, useState } from "react";
import {
  helpAndSupport,
  getAllHelpAndSupportHistory,
} from "../../../api/user/user.api";
import TableComponent from "../../UI/TableComponent";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../../../redux/slice/loaderSlice";
import Swal from "sweetalert2";
import { MessageSquare, Send, LifeBuoy, Terminal } from "lucide-react";

const HelpAndSupport = () => {
  const dispatch = useDispatch();

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);

  /* 🔥 Fetch History */
  const fetchHistory = async () => {
    try {
      dispatch(showLoader());
      const res = await getAllHelpAndSupportHistory();
      setHistory(res?.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      dispatch(hideLoader());
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  /* 🔥 Submit Ticket */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!subject || !message) {
      return Swal.fire({
        icon: "warning",
        title: "DATA_MISSING",
        text: "All input fields are required for transmission",
        background: "#020617",
        color: "#ffffff",
        confirmButtonColor: "#1fc7d4"
      });
    }

    try {
      dispatch(showLoader());
      const res = await helpAndSupport({ subject, message });

      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "TICKET_OPENED",
          text: "Support request dispatched to administration",
          background: "#020617",
          color: "#ffffff",
          confirmButtonColor: "#1fc7d4"
        });
        setSubject("");
        setMessage("");
        fetchHistory();
      } else {
        Swal.fire("Error", res?.message || "Transmission failed", "error");
      }
    } catch {
      Swal.fire("Error", "Critical system link failure", "error");
    } finally {
      dispatch(hideLoader());
    }
  };

  /* 🔥 Precision Columns */
  const columns = [
    {
      header: "Ticket_Subject",
      accessor: "subject",
      render: (val) => (
        <span className="font-bold text-white uppercase tracking-tight text-[13px]">{val}</span>
      ),
    },
    {
      header: "Transmission_Data",
      accessor: "message",
      render: (val) => (
        <span className="text-slate-500 text-[11px] font-mono line-clamp-1 italic">
          {val}
        </span>
      ),
    },
    {
      header: "Log_Date",
      accessor: "createdAt",
      render: (val) => (
        <span className="text-[11px] font-mono text-slate-500">
          {new Date(val).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' })}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6 md:p-10 bg-[#020617] space-y-10 text-white">

      {/* HEADER */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <LifeBuoy size={20} className="text-[#1fc7d4] animate-spin-slow" />
          <h2 className="text-2xl font-black uppercase tracking-tighter italic text-white">
            System <span className="text-slate-500">Liaison</span>
          </h2>
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
          Submit encrypted inquiries to system administrators
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* FORM SIDE */}
        <div className="lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-2xl p-8 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <MessageSquare size={80} />
          </div>
          
          <div className="space-y-6 relative z-10">
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">
                Incident_Subject
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary..."
                className="w-full px-4 py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm font-medium text-white outline-none focus:border-[#1fc7d4]/50 focus:ring-1 focus:ring-[#1fc7d4]/20 transition-all"
              />
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">
                Detailed_Log
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain the technical variance..."
                rows={5}
                className="w-full px-4 py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm font-medium text-white outline-none focus:border-[#1fc7d4]/50 focus:ring-1 focus:ring-[#1fc7d4]/20 transition-all resize-none"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="group w-full py-4 rounded-xl bg-[#1fc7d4] hover:bg-[#19b0bc] text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(31,199,212,0.2)]"
            >
              DISPATCH_REQUEST <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* HISTORY SIDE */}
        <div className="lg:col-span-7 space-y-6">
           <div className="flex items-center gap-2 mb-2">
              <Terminal size={14} className="text-slate-500" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Protocol_Archives</span>
           </div>
           
           <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
              <TableComponent
                title="Support_Tickets"
                columns={columns}
                data={history}
              />
           </div>
        </div>
      </div>

      <DashboardFooter />
    </div>
  );
};

export default HelpAndSupport;