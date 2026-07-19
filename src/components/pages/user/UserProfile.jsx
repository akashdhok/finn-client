import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  getUserProfile,
  updateUserProfile,
  addWalletAddress,
  getWalletAddress,
  changePassword,
} from "../../../api/user/user.api";
import Swal from "sweetalert2";
import {
  Camera,
  X,
  Copy,
  Wallet,
  Eye,
  EyeOff,
  CheckCircle,
  ChevronRight,
  User,
  Shield,
  Fingerprint,
} from "lucide-react";
import DashboardFooter from "../../UI/dashboard/DashboardFooter";

const TABS = [
  { label: "Profile", icon: User },
  { label: "Wallet", icon: Wallet },
  { label: "Security", icon: Shield },
];

const UserProfile = () => {
  const { user } = useSelector((state) => state.auth);

  console.log("UserProfile Rendered with user:", user);

  const [activeTab, setActiveTab] = useState("Profile");
  const [profileData, setProfileData] = useState({ name: "", mobile: "" });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [walletAddress, setWalletAddress] = useState("");
  const [walletInput, setWalletInput] = useState("");
  const [walletLoading, setWalletLoading] = useState(false);
  const [walletEditing, setWalletEditing] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPass, setShowPass] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [passLoading, setPassLoading] = useState(false);

  const baseUrl = window.location.origin;
  
  const handleUserProfile = async () => {
    try {
      const res = await getUserProfile();
      setProfileData({
        name: res?.data?.name || "",
        mobile: res?.data?.mobile || "",
        refferalCode: res?.data?.referralCode || "",
      });
      setPreview(res?.data?.profilePhoto || null);
    } catch (err) {
      console.error(err);
    }
  };
  const referralLink = `${baseUrl}/register?ref=${profileData.refferalCode}`;

  const handleGetWallet = async () => {
    try {
      const res = await getWalletAddress();
      const addr = res?.data || res?.data?.address || "";
      setWalletAddress(addr);
      setWalletInput(addr);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    handleUserProfile();
    handleGetWallet();
  }, []);

  const handleChange = (e) =>
    setProfileData({ ...profileData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", profileData.name);
      formData.append("mobile", profileData.mobile);
      if (profilePhoto) formData.append("profilePhoto", profilePhoto);
      const res = await updateUserProfile(formData);
      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "Profile Updated!",
          background: "#020617",
          color: "#fff",
          timer: 1500,
          showConfirmButton: false,
        });
        setIsEditing(false);
        handleUserProfile();
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        background: "#020617",
        color: "#fff",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveWallet = async () => {
    if (!walletInput.trim()) {
      Swal.fire({
        icon: "error",
        title: "Enter valid wallet",
        background: "#020617",
        color: "#fff",
      });
      return;
    }
    setWalletLoading(true);
    try {
      const res = await addWalletAddress({ walletAddress: walletInput.trim() });
      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "Wallet Linked!",
          background: "#020617",
          color: "#fff",
          timer: 1500,
          showConfirmButton: false,
        });
        setWalletAddress(walletInput.trim());
        setWalletEditing(false);
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Failed to save wallet",
        background: "#020617",
        color: "#fff",
      });
    } finally {
      setWalletLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Passwords don't match",
        background: "#020617",
        color: "#fff",
      });
      return;
    }

    setPassLoading(true);
    try {
      const res = await changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      if (res?.success) {
        Swal.fire({
          icon: "success",
          title: "Password Changed!",
          background: "#020617",
          color: "#fff",
          timer: 1500,
          showConfirmButton: false,
        });
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: err?.response?.data?.message || "Failed to change password",
        background: "#020617",
        color: "#fff",
      });
    } finally {
      setPassLoading(false);
    }
  };

  const copyReferral = () => {
    navigator.clipboard.writeText(referralLink);
    Swal.fire({
      icon: "success",
      title: "Copied!",
      background: "#020617",
      color: "#fff",
      timer: 1200,
      showConfirmButton: false,
    });
  };

  const initials = profileData.name
    ? profileData.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const togglePass = (field) =>
    setShowPass((prev) => ({ ...prev, [field]: !prev[field] }));

  const inputCls =
    "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-[#1fc7d4]/50 focus:ring-1 focus:ring-[#1fc7d4]/30 transition-all font-mono";

  const PasswordInput = ({ label, field, stateKey }) => (
    <div className="mb-5">
      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
        {label}
      </label>

      <div className="relative group">
        <input
          type={showPass[stateKey] ? "text" : "password"}
          value={passwordData[field]}
          onChange={(e) =>
            setPasswordData((prev) => ({
              ...prev,
              [field]: e.target.value,
            }))
          }
          placeholder={`••••••••`}
          className={inputCls}
        />

        <button
          type="button"
          onClick={() => togglePass(stateKey)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#1fc7d4]"
        >
          {showPass[stateKey] ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );

  const ReadField = ({ label, value }) => (
    <div>
      <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1.5">
        {label}
      </label>
      <div className="px-4 py-3 bg-white/[0.03] rounded-xl text-sm text-slate-300 border border-white/5 font-mono">
        {value || <span className="text-slate-700">NOT_SET</span>}
      </div>
    </div>
  );

  return (
    <div className="bg-[#020617] p-4 md:p-8 space-y-8 text-white">
      <div className="space-y-8">
        {/* ── HEADER CARD ── */}
        <div className="bg-[#0a101f] rounded-md border border-white/5 shadow-2xl p-6 md:p-8 overflow-hidden relative group">
          <div className="absolute -right-10 -top-10 text-white/[0.02] rotate-12 group-hover:rotate-0 transition-transform duration-700">
            <Fingerprint size={240} />
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="relative shrink-0">
                {preview ? (
                  <img
                    src={preview}
                    alt="avatar"
                    className="w-24 h-24 rounded-2xl object-cover ring-2 ring-white/10 shadow-2xl"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#6a98e0] to-[#1fc7d4] flex items-center justify-center text-black font-black text-3xl shadow-2xl">
                    {initials}
                  </div>
                )}
                {isEditing && (
                  <label className="absolute -bottom-2 -right-2 bg-[#1fc7d4] hover:bg-[#18a6b1] rounded-xl w-8 h-8 flex items-center justify-center cursor-pointer shadow-lg transition-transform hover:scale-110">
                    <Camera size={14} className="text-black" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tighter italic">
                  {profileData.name || "UNIDENTIFIED_USER"}
                </h2>
                <p className="text-xs font-mono text-slate-500 mb-4">
                  {user?.email}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <span className="text-[9px] font-black bg-white/5 text-[#1fc7d4] border border-[#1fc7d4]/20 px-3 py-1 rounded-full uppercase tracking-widest">
                    {user?.role || "USER_NODE"}
                  </span>
                  <span className="text-[9px] font-black bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-3 py-1 rounded-full uppercase tracking-widest">
                    SECURE_LINK
                  </span>
                </div>
              </div>
            </div>

            {/* Referral Section */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5 max-w-md w-full sm:w-auto backdrop-blur-md">
              <p className="text-[10px] font-black text-[#6a98e0] uppercase tracking-[0.2em] mb-1">
                Network_Expansion_Link
              </p>
              <p className="text-[10px] text-slate-500 mb-4 font-mono">
                Invite nodes to the architecture and generate yields.
              </p>
              <div className="bg-black/40 border border-white/5 rounded-xl flex items-center gap-3 px-3 py-2">
                <span className="flex-1 text-[10px] text-slate-400 truncate font-mono">
                  {referralLink}
                </span>
                <button
                  onClick={copyReferral}
                  className="bg-[#1fc7d4] cursor-pointer hover:bg-[#18a6b1] text-black rounded-lg px-4 py-1.5 text-[10px] font-black uppercase flex items-center gap-2 shrink-0 transition-all active:scale-95"
                >
                  <Copy size={12} /> Copy
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 bg-white/5 border border-white/5 rounded-2xl p-1.5 w-fit shadow-inner">
          {TABS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                activeTab === label
                  ? "bg-[#6a98e0] text-black shadow-lg shadow-[#6a98e0]/20"
                  : "text-slate-500 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "Profile" && (
          <div className="bg-[#0a101f] rounded-2xl border border-white/5 shadow-2xl p-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
              <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <User size={16} className="text-[#1fc7d4]" />{" "}
                Personal_Core_Information
              </h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest text-slate-300 transition-all"
                >
                  EDIT PROFILE
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={handleUpdateProfile}
                    disabled={loading}
                    className="px-5 py-2 rounded-xl bg-[#1fc7d4] hover:bg-[#18a6b1] disabled:opacity-50 text-[10px] font-black uppercase tracking-widest text-black transition-all"
                  >
                    {loading ? "PROCESSING..." : "SAVE_CHANGES"}
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      handleUserProfile();
                    }}
                    className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  label: "Full_Identity_Name",
                  name: "name",
                  placeholder: "Enter legal name",
                },
                {
                  label: "Mobile_Comm_Channel",
                  name: "mobile",
                  placeholder: "Enter contact number",
                },
              ].map(({ label, name, placeholder }) => (
                <div key={name}>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
                    {label}
                  </label>
                  {isEditing ? (
                    <input
                      name={name}
                      value={profileData[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      className={inputCls}
                    />
                  ) : (
                    <div className="px-4 py-3 bg-white/[0.03] rounded-xl text-sm text-slate-300 border border-white/5 font-mono">
                      {profileData[name] || (
                        <span className="text-slate-700">UNDEFINED</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <ReadField label="Authenticated_Email" value={user?.email} />
              <ReadField label="System_Privileges" value={user?.role} />
              <ReadField label="Deployment_Tag" value={user?.referralCode} />
              <ReadField label="Node_Connectivity" value="STABLE_ACTIVE" />
            </div>
          </div>
        )}

        {/* ── TAB: WALLET ── */}
        {activeTab === "Wallet" && (
          <div className="bg-[#0a101f] rounded-2xl border border-white/5 shadow-2xl p-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h3 className="text-sm font-black text-white uppercase tracking-widest mb-2">
              Target_Disbursement_Vault
            </h3>
            <p className="text-[10px] font-mono text-slate-500 mb-8 uppercase tracking-widest">
              Linked blockchain destination for capital outflow.
            </p>

            {walletAddress && !walletEditing && (
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 mb-8 group">
                <div className="p-3 bg-emerald-500/10 rounded-xl">
                  <CheckCircle size={24} className="text-emerald-500" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-black text-emerald-500/60 uppercase tracking-widest mb-1">
                    Active_Wallet_Signature
                  </p>
                  <p className="text-lg font-mono text-emerald-400 break-all leading-tight">
                    {walletAddress}
                  </p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(walletAddress);
                    Swal.fire({
                      icon: "success",
                      title: "Copied!",
                      background: "#020617",
                      color: "#fff",
                      timer: 1000,
                      showConfirmButton: false,
                    });
                  }}
                  className="bg-emerald-500/10 hover:bg-emerald-500 hover:text-black rounded-xl p-3 text-emerald-500 transition-all border border-emerald-500/20"
                >
                  <Copy size={18} />
                </button>
              </div>
            )}

            {(walletEditing || !walletAddress) && (
              <div className="mb-8 max-w-2xl">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">
                  {walletAddress
                    ? "Update_Vault_Address"
                    : "Initialize_Vault_Address"}
                </label>
                <div className="flex gap-3">
                  <input
                    value={walletInput}
                    onChange={(e) => setWalletInput(e.target.value)}
                    placeholder="0x..."
                    className={`${inputCls} flex-1`}
                  />
                  <button
                    onClick={handleSaveWallet}
                    disabled={walletLoading}
                    className="px-8 py-3 rounded-xl bg-[#1fc7d4] hover:bg-[#18a6b1] text-black text-[10px] font-black uppercase tracking-widest transition-all"
                  >
                    {walletLoading ? "SYNCING..." : "SAVE"}
                  </button>
                  {walletAddress && (
                    <button
                      onClick={() => {
                        setWalletEditing(false);
                        setWalletInput(walletAddress);
                      }}
                      className="px-4 py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 transition-all"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>
            )}

            {walletAddress && !walletEditing && (
              <button
                onClick={() => setWalletEditing(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest text-slate-300 transition-all"
              >
                Modify_Address{" "}
                <ChevronRight size={14} className="text-[#1fc7d4]" />
              </button>
            )}
          </div>
        )}

        {/* ── TAB: SECURITY ── */}
        {activeTab === "Security" && (
          <div className="bg-[#0a101f] rounded-2xl border border-white/5 shadow-2xl p-8 max-w-xl animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="mb-10">
              <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Shield size={16} className="text-amber-500" />{" "}
                Security_Override_Protocol
              </h3>
              <p className="text-[10px] font-mono text-slate-500 mt-2 uppercase tracking-widest">
                Refresh access keys to maintain system integrity.
              </p>
            </div>

            <form onSubmit={handleChangePassword}>
              <PasswordInput
                label="Current_Auth_Key"
                field="currentPassword"
                stateKey="current"
              />
              <PasswordInput
                label="New_Override_Key"
                field="newPassword"
                stateKey="new"
              />
              <PasswordInput
                label="Confirm_New_Key"
                field="confirmPassword"
                stateKey="confirm"
              />

              {passwordData.newPassword && passwordData.confirmPassword && (
                <div
                  className={`mb-8 px-5 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border flex items-center gap-3 ${
                    passwordData.newPassword === passwordData.confirmPassword
                      ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/20"
                      : "bg-rose-500/5 text-rose-500 border-rose-500/20"
                  }`}
                >
                  {passwordData.newPassword === passwordData.confirmPassword ? (
                    <>
                      {" "}
                      <CheckCircle size={14} /> Keys_Match_Valid{" "}
                    </>
                  ) : (
                    <>
                      {" "}
                      <X size={14} /> Mismatch_Detected{" "}
                    </>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={passLoading}
                className="w-full py-4 rounded-xl bg-[#6a98e0] hover:bg-[#5b87c9] disabled:opacity-50 text-black text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#6a98e0]/20 transition-all active:scale-95"
              >
                {passLoading ? "ENCRYPTING..." : "COMMIT_NEW_KEY"}
              </button>
            </form>
          </div>
        )}
      </div>

      <DashboardFooter />
    </div>
  );
};

export default UserProfile;
