import React, { useState, useEffect } from "react";
import { makeInvestment, getMyInvestment , adminWalletAddress} from "../../../api/user/user.api";
import Swal from "sweetalert2";
import TableComponent from "../../UI/TableComponent";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";
import {
  Rocket,
  ShieldCheck,
  Cpu,
  ArrowUpRight,
  Wallet,
  X,
  CheckCircle,
  Loader,
} from "lucide-react";

import { ethers } from "ethers";

const WALLETS = [
  {
    id: "metamask",
    name: "MetaMask",
    icon: "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg",
    checkFn: () =>
      typeof window.ethereum !== "undefined" && window.ethereum.isMetaMask,
    getProvider: () => window.ethereum,
  },
  {
    id: "safepal",
    name: "SafePal",
    icon: "https://cryptologos.cc/logos/safepal-sfp-logo.svg",
    checkFn: () =>
      typeof window.ethereum !== "undefined" && window.ethereum.isSafePal,
    getProvider: () => window.ethereum,
  },
  {
    id: "trustwallet",
    name: "Trust Wallet",
    icon: "https://trustwallet.com/assets/images/media/assets/TWT.png",
    checkFn: () =>
      typeof window.ethereum !== "undefined" && window.ethereum.isTrust,
    getProvider: () => window.ethereum,
  },
  {
    id: "walletconnect",
    name: "WalletConnect",
    icon: "https://avatars.githubusercontent.com/u/37784886",
    checkFn: () => false, // Requires extra lib — show as "coming soon"
    getProvider: () => null,
    comingSoon: true,
  },
  {
    id: "coinbase",
    name: "Coinbase Wallet",
    icon: "https://avatars.githubusercontent.com/u/1885080",
    checkFn: () =>
      typeof window.ethereum !== "undefined" &&
      window.ethereum.isCoinbaseWallet,
    getProvider: () => window.ethereum,
  },
  {
    id: "phantom",
    name: "Phantom",
    icon: "https://phantom.app/img/phantom-logo.png",
    checkFn: () =>
      typeof window.solana !== "undefined" && window.solana.isPhantom,
    getProvider: () => window.solana,
    isSolana: true,
  },
];
const USDT_CONTRACT = "0x55d398326f99059fF775485246999027B3197955";

const USDT_ABI = [
  "function transfer(address to, uint amount) returns (bool)",
  "function decimals() view returns (uint8)",
];

// const sendEthTransaction = async (provider, amountUSD) => {
//   const accounts = await provider.request({ method: "eth_requestAccounts" });
//   const from = accounts[0];

//   // Convert USD to ETH rough estimate (you can use a price feed for accuracy)
//   // For now we treat amount as raw ETH in wei for demo; adapt as needed
//   const amountInWei = "0x" + BigInt(Math.floor(amountUSD * 1e15)).toString(16); // 0.001 ETH per $1 demo

//   const txParams = {
//     from,
//     to: RECEIVER_ADDRESS,
//     value: amountInWei,
//     gas: "0x5208", // 21000
//   };

//   const txHash = await provider.request({
//     method: "eth_sendTransaction",
//     params: [txParams],
//   });

//   return txHash;
// };

const sendEthTransaction = async (provider, amountUSD, receiverAddress) => {
  // connect wallet
  await provider.request({
    method: "eth_requestAccounts",
  });

  // switch BSC
  try {
    await provider.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: "0x38" }],
    });
  } catch (switchError) {
    if (switchError.code === 4902) {
      await provider.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: "0x38",
            chainName: "BNB Smart Chain",
            nativeCurrency: {
              name: "BNB",
              symbol: "BNB",
              decimals: 18,
            },
            rpcUrls: ["https://bsc-dataseed.binance.org/"],
            blockExplorerUrls: ["https://bscscan.com"],
          },
        ],
      });
    }
  }

  // ethers provider
  const ethersProvider = new ethers.BrowserProvider(provider);

  const signer = await ethersProvider.getSigner();

  // USDT contract
  const usdtContract = new ethers.Contract(USDT_CONTRACT, USDT_ABI, signer);

  // get decimals
  const decimals = await usdtContract.decimals();

  // convert amount
  const parsedAmount = ethers.parseUnits(amountUSD.toString(), decimals);

  // transfer USDT
  const tx = await usdtContract.transfer(receiverAddress, parsedAmount);

  // wait confirmation
  await tx.wait();

  return tx.hash;
};

// ─── WalletModal Component ────────────────────────────────────────────────────
const WalletModal = ({ onClose, onSelect, amount, adminWallet }) => {
  const [connecting, setConnecting] = useState(null);

  const handleWalletSelect = async (wallet) => {
    if (wallet.comingSoon) {
      Swal.fire({
        icon: "info",
        title: "Coming Soon",
        text: `${wallet.name} integration is coming soon!`,
        background: "#020617",
        color: "#ffffff",
        confirmButtonColor: "#d4af37",
      });
      return;
    }

    const isAvailable = wallet.checkFn();

    if (!isAvailable) {
      Swal.fire({
        icon: "warning",
        title: "Wallet Not Found",
        html: `<p style="color:#94a3b8">${wallet.name} is not installed.<br/>Please install it and refresh.</p>`,
        background: "#020617",
        color: "#ffffff",
        confirmButtonColor: "#d4af37",
      });
      return;
    }

    setConnecting(wallet.id);
    try {
      const provider = wallet.getProvider();
      let txHash;

      if (wallet.isSolana) {
        // Solana (Phantom) — basic connect only, SOL tx needs extra setup
        await provider.connect();
        txHash = `SOL_${Date.now()}_demo`;
        Swal.fire({
          icon: "info",
          title: "Phantom Connected",
          text: "Solana payment processing — integrate @solana/web3.js for full support.",
          background: "#020617",
          color: "#ffffff",
          confirmButtonColor: "#d4af37",
        });
        setConnecting(null);
        return;
      } else {
        txHash = await sendEthTransaction(provider, Number(amount), adminWallet);
      }

      setConnecting(null);
      onClose();
      onSelect(txHash);
    } catch (err) {
      setConnecting(null);
      if (err.code === 4001) {
        Swal.fire({
          icon: "error",
          title: "Rejected",
          text: "Transaction was rejected by the user.",
          background: "#020617",
          color: "#ffffff",
          confirmButtonColor: "#d4af37",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Transaction Failed",
          text: err.message || "Unknown error",
          background: "#020617",
          color: "#ffffff",
          confirmButtonColor: "#d4af37",
        });
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-[#050f1f] border border-white/10 rounded-2xl shadow-2xl p-6 z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black uppercase tracking-tight text-white">
              Connect <span className="text-[#d4af37]">Wallet</span>
            </h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">
              Select your preferred wallet to pay
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          >
            <X size={16} className="text-slate-400" />
          </button>
        </div>

        {/* Amount Preview */}
        <div className="mb-5 p-3 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Deploying
          </span>
          <span className="font-mono text-[#d4af37] font-black text-lg">
            $ {Number(amount).toLocaleString()}
          </span>
        </div>

        {/* Receiver Address */}
        {/* <div className="mb-5 p-3 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-1.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Wallet size={12} />
            Receiver_Address
          </span>
          <span className="font-mono text-[#d4af37] text-xs break-all">
            {adminWallet || "Loading..."}
          </span>
        </div> */}

        {/* Wallet List */}
        <div className="space-y-3">
          {WALLETS.map((wallet) => {
            const isLoading = connecting === wallet.id;
            return (
              <button
                key={wallet.id}
                onClick={() => handleWalletSelect(wallet)}
                disabled={!!connecting}
                className={`group w-full flex items-center gap-4 p-4 rounded-xl border transition-all
                  ${
                    wallet.comingSoon
                      ? "border-white/5 bg-white/[0.02] opacity-50 cursor-not-allowed"
                      : "border-white/10 bg-white/[0.03] hover:border-[#d4af37]/40 hover:bg-[#d4af37]/5 cursor-pointer"
                  }
                  ${isLoading ? "border-[#d4af37]/40 bg-[#d4af37]/5" : ""}
                  disabled:opacity-60
                `}
              >
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/10 flex items-center justify-center flex-shrink-0">
                  <img
                    src={wallet.icon}
                    alt={wallet.name}
                    className="w-7 h-7 object-contain"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                </div>
                <div className="flex-1 text-left">
                  <span className="text-sm font-black text-white group-hover:text-[#d4af37] transition-colors">
                    {wallet.name}
                  </span>
                  {wallet.comingSoon && (
                    <span className="ml-2 text-[9px] font-bold uppercase tracking-widest text-amber-500/70 border border-amber-500/30 px-1.5 py-0.5 rounded">
                      Soon
                    </span>
                  )}
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {wallet.isSolana ? "Solana Network" : "EVM Compatible"}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  {isLoading ? (
                    <Loader size={16} className="text-[#d4af37] animate-spin" />
                  ) : (
                    <ArrowUpRight
                      size={16}
                      className="text-slate-600 group-hover:text-[#d4af37] transition-colors"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-[9px] text-center text-slate-600 font-bold uppercase tracking-widest">
          Non-custodial · End-to-End Encrypted · Secure
        </p>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
const MakeInvestment = () => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [investments, setInvestments] = useState([]);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [adminWallet, setAdminWallet] = useState("");

  const fetchInvestments = async () => {
    try {
      const res = await getMyInvestment();
      setInvestments(res?.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchWallet = async () => {
    try {
      const res = await adminWalletAddress();
      const address = res?.data?.walletAddress || res?.walletAddress || res?.data?.address || res?.address || "0x189116cfCD00C80607D0F9fE8DCf050dE752461D";
      setAdminWallet(address);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchInvestments();
    fetchWallet();
  }, []);

  // Called when user picks a wallet and tx is sent successfully
  const handleWalletPayment = async (txHash) => {
    setLoading(true);
    try {
      const res = await makeInvestment({
        investmentAmount: amount,
        txResponse: txHash,
      });

      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "Protocol Initialized",
          html: `<p style="color:#94a3b8">Investment deployed successfully.</p>
                 <p style="color:#d4af37;font-size:10px;margin-top:8px;word-break:break-all;">TX: ${txHash}</p>`,
          background: "#020617",
          color: "#ffffff",
          iconColor: "#d4af37",
          confirmButtonColor: "#d4af37",
        });
        setAmount("");
        fetchInvestments();
      } else {
        Swal.fire("Error", res?.message || "Deployment failed", "error");
      }
    } catch (err) {
      Swal.fire("Error", "Critical system error", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) {
      return Swal.fire({
        icon: "error",
        title: "Invalid Amount",
        text: "Please enter a valid capital amount",
        background: "#020617",
        color: "#ffffff",
        confirmButtonColor: "#d4af37",
      });
    }
    if (!adminWallet) {
      return Swal.fire({
        icon: "error",
        title: "System Error",
        text: "Receiver wallet address is not available. Please try again later.",
        background: "#020617",
        color: "#ffffff",
        confirmButtonColor: "#d4af37",
      });
    }
    setShowWalletModal(true);
  };

  const columns = [
    {
      header: "Capital_Deployed",
      accessor: "investmentAmount",
      render: (val) => (
        <span className="font-mono text-[#d4af37] font-black text-sm">
          $ {Number(val).toLocaleString()}
        </span>
      ),
    },
    {
      header: "TX_Signature",
      accessor: "txResponse",
      render: (val) => (
        <span className="font-mono text-[10px] text-slate-500 truncate max-w-[150px] block">
          {val || "0x_STABLE_GEN_LOG"}
        </span>
      ),
    },
    {
      header: "Timestamp",
      accessor: "createdAt",
      render: (val) => (
        <span className="text-[11px] font-medium text-slate-400">
          {new Date(val).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      header: "Protocol_Status",
      accessor: "status",
      render: (val) => (
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/80">
            {val || "Active"}
          </span>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen p-6 md:p-10 bg-[#020617] space-y-10 text-white">
      {/* Wallet Modal */}
      {showWalletModal && (
        <WalletModal
          amount={amount}
          adminWallet={adminWallet}
          onClose={() => setShowWalletModal(false)}
          onSelect={handleWalletPayment}
        />
      )}

      {/* Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Rocket size={20} className="text-[#d4af37]" />
          <h2 className="text-2xl font-black uppercase tracking-tighter ">
            Capital <span className="text-slate-500">Deployment</span>
          </h2>
        </div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
          Initialize new investment protocols to the vault
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Investment Form */}
        <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-2xl p-8 relative overflow-hidden backdrop-blur-md shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <ShieldCheck size={60} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">
                Deployment_Amount (USD)
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37] font-bold">
                  $
                </div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-10 pr-4 py-4 bg-black/40 border border-white/10 rounded-xl text-xl font-mono text-white outline-none focus:border-[#d4af37]/50 focus:ring-1 focus:ring-[#d4af37]/20 transition-all placeholder:text-slate-700"
                />
              </div>
            </div>

            {/* {adminWallet && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <label className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1.5 flex items-center gap-1.5">
                  <Wallet size={10} />
                  Receiver_Address
                </label>
                <div className="font-mono text-[11px] text-[#d4af37] break-all">
                  {adminWallet}
                </div>
              </div>
            )} */}

            <button
              type="submit"
              disabled={loading}
              className="group w-full py-4 rounded-xl bg-[#d4af37] hover:bg-[#19b0bc] text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(31,199,212,0.3)] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader size={14} className="animate-spin" /> Processing...
                </>
              ) : (
                <>
                  <Wallet size={14} />
                  Connect & Deploy{" "}
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </>
              )}
            </button>

            <p className="text-[9px] text-center text-slate-600 font-bold uppercase tracking-widest">
              Secure_End-to-End_Transaction
            </p>
          </form>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/20 rounded-2xl p-6 flex items-center gap-6">
            <div className="p-4 bg-[#d4af37]/10 rounded-full">
              <Cpu className="text-[#d4af37]" size={24} />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase ">
                Smart Protocol Active
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Connect your wallet, approve the transaction, and your
                investment will be automatically processed and start yielding
                returns.
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            <TableComponent
              title="Deployment_History"
              columns={columns}
              data={investments}
              showSearch={false}
            />
          </div>
        </div>
      </div>

      <DashboardFooter />
    </div>
  );
};

export default MakeInvestment;











// import React, { useState, useEffect } from "react";
// import { makeInvestment, getMyInvestment } from "../../../api/user/user.api";
// import Swal from "sweetalert2";
// import TableComponent from "../../UI/TableComponent";
// import DashboardFooter from "../../UI/dashboard/DashboardFooter";
// import {
//   Rocket,
//   ShieldCheck,
//   Cpu,
//   ArrowUpRight,
//   Wallet,
//   Loader,
//   Copy,
//   Check,
//   X,
//   QrCode,
//   Hash,
// } from "lucide-react";


// const PaymentModal = ({ paymentDetails, onClose }) => {
//   const [copied, setCopied] = useState(false);

//   const handleCopy = () => {
//     navigator.clipboard.writeText(paymentDetails.walletAddress);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   if (!paymentDetails) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
//       <div
//         className="bg-[#0a111f] border border-[#d4af37]/25 rounded-2xl w-full max-w-md shadow-[0_0_60px_rgba(0,0,0,0.8)] relative overflow-hidden"
//         style={{ animation: "modalIn 0.25s ease" }}
//       >
//         {/* Gold top accent line */}
//         <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

//         <div className="p-6">
//           {/* Header */}
//           <div className="flex items-center justify-between mb-5">
//             <div className="flex items-center gap-2">
//               <QrCode size={16} className="text-[#d4af37]" />
//               <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-[#d4af37]">
//                 Payment Details
//               </h3>
//             </div>
//             <button
//               onClick={onClose}
//               className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/25 transition-all"
//             >
//               <X size={14} />
//             </button>
//           </div>

//           {/* Status Badge */}
//           <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1.5 w-fit mb-5">
//             <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#10b981]" />
//             <span className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400">
//               {paymentDetails.paymentStatus || "Waiting for Payment"}
//             </span>
//           </div>

//           {/* QR Code + Amount Row */}
//           <div className="flex gap-4 items-start mb-5">
//             {/* QR Code */}
//             <div className="bg-white rounded-xl p-2 w-[112px] h-[112px] flex-shrink-0 shadow-lg">
//               {paymentDetails.qrCode ? (
//                 <img
//                   src={paymentDetails.qrCode}
//                   alt="Payment QR Code"
//                   className="w-full h-full object-contain"
//                 />
//               ) : (
//                 <div className="w-full h-full flex items-center justify-center text-gray-300">
//                   <QrCode size={40} />
//                 </div>
//               )}
//             </div>

//             {/* Amount + IDs */}
//             <div className="flex-1 min-w-0">
//               <p className="text-3xl font-mono font-bold text-[#d4af37] leading-none mb-1">
//                 {Number(paymentDetails.amount).toFixed(6)}
//               </p>
//               <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] mb-4">
//                 {paymentDetails.currency?.toUpperCase() || "USDT TRC20"}
//               </p>

//               <div className="space-y-2.5">
//                 <div>
//                   <p className="text-[9px] text-slate-600 uppercase tracking-widest mb-0.5">
//                     Payment ID
//                   </p>
//                   <p className="text-[11px] font-mono text-slate-400">
//                     {paymentDetails.paymentId}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-[9px] text-slate-600 uppercase tracking-widest mb-0.5">
//                     Order ID
//                   </p>
//                   <p className="text-[11px] font-mono text-slate-400 truncate">
//                     {paymentDetails.orderId}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Wallet Address Box */}
//           <div className="bg-white/[0.04] border border-white/[0.07] rounded-xl p-4 mb-4">
//             <p className="text-[9px] text-slate-600 uppercase tracking-[0.2em] mb-2.5 flex items-center gap-1.5">
//               <Wallet size={10} />
//               Send to Wallet Address
//             </p>
//             <div className="flex items-center gap-2">
//               <p className="text-[11px] font-mono text-slate-300 flex-1 break-all leading-relaxed">
//                 {paymentDetails.walletAddress}
//               </p>
//               <button
//                 onClick={handleCopy}
//                 className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wide transition-all ${
//                   copied
//                     ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-400"
//                     : "bg-[#d4af37]/10 border border-[#d4af37]/25 text-[#d4af37] hover:bg-[#d4af37]/20"
//                 }`}
//               >
//                 {copied ? (
//                   <>
//                     <Check size={11} />
//                     Copied
//                   </>
//                 ) : (
//                   <>
//                     <Copy size={11} />
//                     Copy
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>

//           {/* Investment ID */}
//           <div className="border-t border-white/[0.05] pt-3.5 mb-4">
//             <div className="flex items-center justify-between gap-2">
//               <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
//                 <Hash size={10} />
//                 Investment ID
//               </div>
//               <span className="text-[10px] font-mono text-slate-500 truncate max-w-[220px]">
//                 {paymentDetails.investmentId}
//               </span>
//             </div>
//           </div>

//           {/* Footer Note */}
//           <p className="text-[9px] text-slate-600 text-center leading-relaxed">
//             Scan QR code or copy wallet address and send the exact amount.
//             <br />
//             Payment will be confirmed automatically.
//           </p>
//         </div>
//       </div>

//       <style>{`
//         @keyframes modalIn {
//           from { opacity: 0; transform: scale(0.95) translateY(8px); }
//           to   { opacity: 1; transform: scale(1) translateY(0); }
//         }
//       `}</style>
//     </div>
//   );
// };

// const MakeInvestment = () => {
//   const [amount, setAmount] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [investments, setInvestments] = useState([]);
//   const [paymentModal, setPaymentModal] = useState(null);

//   const fetchInvestments = async () => {
//     try {
//       const res = await getMyInvestment();
//       setInvestments(res?.data || []);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchInvestments();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!amount || Number(amount) <= 0) {
//       return Swal.fire({
//         icon: "error",
//         title: "Invalid Amount",
//         text: "Please enter a valid capital amount",
//         background: "#020617",
//         color: "#ffffff",
//         confirmButtonColor: "#d4af37",
//       });
//     }

//     setLoading(true);

//     try {
//       const res = await makeInvestment({
//         investmentAmount: amount,
//       });

//       if (res?.success) {
//         // Show payment details modal
//         setPaymentModal(res.paymentDetails);
//         setAmount("");
//         fetchInvestments();
//       } else {
//         Swal.fire({
//           icon: "error",
//           title: "Error",
//           text: res?.message || "Deployment failed",
//           background: "#020617",
//           color: "#ffffff",
//           confirmButtonColor: "#d4af37",
//         });
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: "error",
//         title: "Critical Error",
//         text: "Something went wrong. Please try again.",
//         background: "#020617",
//         color: "#ffffff",
//         confirmButtonColor: "#d4af37",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const columns = [
//     {
//       header: "Capital_Deployed",
//       accessor: "investmentAmount",
//       render: (val) => (
//         <span className="font-mono text-[#d4af37] font-black text-sm">
//           $ {Number(val).toLocaleString()}
//         </span>
//       ),
//     },
//     {
//       header: "TX_Signature",
//       accessor: "txResponse",
//       render: (val) => (
//         <span className="font-mono text-[10px] text-slate-500 truncate max-w-[150px] block">
//           {val || "—"}
//         </span>
//       ),
//     },
//     {
//       header: "Timestamp",
//       accessor: "createdAt",
//       render: (val) => (
//         <span className="text-[11px] font-medium text-slate-400">
//           {new Date(val).toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric",
//           })}
//         </span>
//       ),
//     },
//     {
//       header: "Protocol_Status",
//       accessor: "status",
//       render: (val) => (
//         <div className="flex items-center gap-2">
//           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
//           <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/80">
//             {val || "Active"}
//           </span>
//         </div>
//       ),
//     },
//   ];

//   return (
//     <div className="min-h-screen p-6 md:p-10 bg-[#020617] space-y-10 text-white">

//       {/* Payment Modal */}
//       {paymentModal && (
//         <PaymentModal
//           paymentDetails={paymentModal}
//           onClose={() => setPaymentModal(null)}
//         />
//       )}

//       {/* Header */}
//       <div className="flex flex-col gap-1">
//         <div className="flex items-center gap-2">
//           <Rocket size={20} className="text-[#d4af37]" />
//           <h2 className="text-2xl font-black uppercase tracking-tighter">
//             Capital <span className="text-slate-500">Deployment</span>
//           </h2>
//         </div>
//         <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
//           Initialize new investment protocols to the vault
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

//         {/* Investment Form */}
//         <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-2xl p-8 relative overflow-hidden backdrop-blur-md shadow-2xl">
//           <div className="absolute top-0 right-0 p-4 opacity-10">
//             <ShieldCheck size={60} />
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
//             <div>
//               <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block">
//                 Deployment_Amount (USD)
//               </label>

//               <div className="relative">
//                 <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37] font-bold">
//                   $
//                 </div>
//                 <input
//                   type="number"
//                   value={amount}
//                   onChange={(e) => setAmount(e.target.value)}
//                   placeholder="0.00"
//                   min="1"
//                   step="any"
//                   className="w-full pl-10 pr-4 py-4 bg-black/40 border border-white/10 rounded-xl text-xl font-mono text-white outline-none focus:border-[#d4af37]/50 focus:ring-1 focus:ring-[#d4af37]/20 transition-all placeholder:text-slate-700"
//                 />
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="group w-full py-4 rounded-xl bg-[#d4af37] hover:bg-[#19b0bc] text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(31,199,212,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? (
//                 <>
//                   <Loader size={14} className="animate-spin" />
//                   Processing...
//                 </>
//               ) : (
//                 <>
//                   <Wallet size={14} />
//                   Deploy Investment
//                   <ArrowUpRight
//                     size={16}
//                     className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
//                   />
//                 </>
//               )}
//             </button>
//           </form>
//         </div>

//         {/* Right Side */}
//         <div className="lg:col-span-8 space-y-6">
//           <div className="bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/20 rounded-2xl p-6 flex items-center gap-6">
//             <div className="p-4 bg-[#d4af37]/10 rounded-full">
//               <Cpu className="text-[#d4af37]" size={24} />
//             </div>
//             <div>
//               <h4 className="text-sm font-black uppercase">
//                 Smart Protocol Active
//               </h4>
//               <p className="text-xs text-slate-400 mt-1">
//                 Submit amount to generate a secure USDT TRC20 payment address.
//               </p>
//             </div>
//           </div>

//           {/* Table */}
//           <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
//             <TableComponent
//               title="Deployment_History"
//               columns={columns}
//               data={investments}
//               showSearch={false}
//             />
//           </div>
//         </div>
//       </div>

//       <DashboardFooter />
//     </div>
//   );
// };

// export default MakeInvestment;