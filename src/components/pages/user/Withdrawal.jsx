import React, { useEffect, useState } from "react";
import {
  getWalletAddress,
  sendOtpForWithdrwal,
  processWithdrawal,
  withdrawalHistory,
  getAdminPercentage,
  getUsdtRate,
} from "../../../api/user/user.api";
import TableComponent from "../../UI/TableComponent";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "../../../redux/slice/loaderSlice";
import Swal from "sweetalert2";
import { CreditCard, ShieldCheck, Key, ArrowRightCircle, History } from "lucide-react";

const Withdrawal = () => {
  const dispatch = useDispatch();

  const [walletAddress, setWalletAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [history, setHistory] = useState([]);

  const [adminPercentage, setAdminPercentage] = useState({
    tokenPercentage: 0,
    usdtPercentage: 0,
  });

  const [usdtRate, setUsdtRate] = useState(0);

  const fetchData = async () => {
    try {
      dispatch(showLoader());
      const walletRes = await getWalletAddress();
      const historyRes = await withdrawalHistory();
      setWalletAddress(walletRes?.data || "");
      setHistory(historyRes?.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      dispatch(hideLoader());
    }
  };

  const fetchAdminPercentage = async () => {
    try {
      dispatch(showLoader());
      const res = await getAdminPercentage();
      if (res?.data) {
        setAdminPercentage({
          tokenPercentage: res.data.tokenPercentage,
          usdtPercentage: res.data.usdtPercentage,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      dispatch(hideLoader());
    }
  };

  const fetchUsdtRate = async () => {
    try {
      dispatch(showLoader());
      const res = await getUsdtRate();
      setUsdtRate(res?.rate || 0);
    } catch (err) {
      console.error(err);
    } finally {
      dispatch(hideLoader());
    }
  };

  useEffect(() => {
    fetchAdminPercentage();
    fetchUsdtRate();
    fetchData();
  }, []);

  // 🔥 CALCULATIONS

  const tokenAmountValue =
    amount && adminPercentage.tokenPercentage
      ? (amount * adminPercentage.tokenPercentage) / 100
      : 0;

  const usdtAmountValue =
    amount && adminPercentage.usdtPercentage
      ? (amount * adminPercentage.usdtPercentage) / 100
      : 0;

  const TOKEN_PRICE = 0.25;

  // 👉 FINAL TOKEN COUNT
  const tokenFinal = TOKEN_PRICE ? tokenAmountValue / TOKEN_PRICE : 0;

  const handleSendOtp = async () => {
    try {
      dispatch(showLoader());
      const res = await sendOtpForWithdrwal();
      if (res?.success) {
        setOtpSent(true);
        Swal.fire({
          icon: "success",
          title: "OTP_DISPATCHED",
          text: "Verification code sent to registered email",
          background: "#020617",
          color: "#ffffff",
          confirmButtonColor: "#1fc7d4"
        });
      } else {
        Swal.fire("Error", res?.message, "error");
      }
    } catch {
      Swal.fire("Error", "Failed to send OTP", "error");
    } finally {
      dispatch(hideLoader());
    }
  };

  // ✅ 🔥 UPDATED PAYLOAD HERE
  const handleWithdraw = async (e) => {
    e.preventDefault();

    if (!amount || amount <= 0) return Swal.fire("Error", "Enter valid amount", "error");
    if (!otp) return Swal.fire("Error", "Enter OTP", "error");

    try {
      dispatch(showLoader());

      const res = await processWithdrawal({
        usdtAmount: usdtAmountValue,     // % wala USDT
        tokenAmount: tokenFinal,         // FINAL TOKEN
        totalUsdtAmount: amount,         // user input
        otp,
      });

      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "REQUEST_AUTHORIZED",
          text: "Withdrawal sequence initiated",
          background: "#020617",
          color: "#ffffff",
          confirmButtonColor: "#1fc7d4"
        });

        setAmount("");
        setOtp("");
        setOtpSent(false);
        fetchData();
      } else {
        Swal.fire("Error", res?.message || "Failed", "error");
      }
    } catch {
      Swal.fire("Error", "Something went wrong", "error");
    } finally {
      dispatch(hideLoader());
    }
  };

  const columns = [
    {
      header: "Payout_Amount",
      accessor: "amount",
      render: (val) => (
        <span className="font-mono text-white font-bold text-sm">${val.toLocaleString()}</span>
      ),
    },
    {
      header: "Verification_Status",
      accessor: "status",
      render: (val) => (
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${val === "Completed" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"}`} />
          <span className="text-[10px] font-black uppercase tracking-widest">
            {val || "Pending"}
          </span>
        </div>
      ),
    },
    {
      header: "Timestamp",
      accessor: "createdAt",
      render: (val) => (
        <span className="text-[11px] font-mono text-slate-500">
          {new Date(val).toLocaleDateString("en-IN")}
        </span>
      ),
    },
  ];

  return (
    <div className="p-6 md:p-10 bg-[#020617] space-y-8 text-white">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <div className="lg:col-span-5 space-y-6">

          <div className="bg-white/10 border border-gray-200  rounded-2xl p-5">
            <p className="text-sm text-[#1fc7d4]">{walletAddress}</p>
          </div>

          <div className="bg-white/[0.03] border rounded-2xl p-8">

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter Amount"
              className="w-full p-4 rounded-xl bg-black/40 border"
            />

            {/* 🔥 UI SAME */}
            {amount > 0 && (
              <div className="mt-4 p-4 bg-black/30 rounded-xl border border-white/10 space-y-2">

                <p className="text-xs text-slate-400">Calculation Preview</p>

                <div className="flex justify-between">
                  <span>Token ({adminPercentage.tokenPercentage}%)</span>
                  <span>${tokenAmountValue.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>USDT ({adminPercentage.usdtPercentage}%)</span>
                  <span>${usdtAmountValue.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Final Token</span>
                  <span>{tokenFinal.toFixed(4)} Tokens</span>
                </div>
              </div>
            )}

            {otpSent && (
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-full mt-4 p-4 rounded-xl bg-black/40 border"
              />
            )}

            <button
              onClick={!otpSent ? handleSendOtp : handleWithdraw}
              className="w-full py-4 mt-4 rounded-xl bg-[#1fc7d4] hover:bg-[#19b0bc] text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2"
            >
              {!otpSent ? "GENERATE_KEY" : "AUTHORIZE_PAYOUT"}
              <ArrowRightCircle size={16} />
            </button>

          </div>
        </div>

        <div className="lg:col-span-7">
          <TableComponent columns={columns} data={history} />
        </div>
      </div>

      <DashboardFooter />
    </div>
  );
};

export default Withdrawal;