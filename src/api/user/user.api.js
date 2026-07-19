import { Axios } from "../../constant/MainContant";

export const userLogin = async (data) => {
  try {
    const response = await Axios.post("/user/login", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const userRegister = async (data) => {
  try {
    const response = await Axios.post("/user/register", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.post("/forgot-password" , forgetPassword)
export const forgetPassword = async (data) => {
  try {
    const response = await Axios.post("/user/forgot-password", data);
    return response.data;
  }
  catch (error) {
    return error.response.data;
  }
}

export const getUserProfile = async () => {
  try {
    const response = await Axios.get("/user/profile");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const updateUserProfile = async (data) => {
  try {
    const response = await Axios.put("/user/update-profile", data);

    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const addWalletAddress = async (data) => {
  try {
    const response = await Axios.post("/user/add-walletAddress", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const getWalletAddress = async () => {
  try {
    const response = await Axios.get("/user/get-walletAddress");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const changePassword = async (data) => {
  try {
    const response = await Axios.post("/user/change-password", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const getMyReferrals = async () => {
  try {
    const response = await Axios.get("/user/my-referrals");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

export const getMyDownline = async () => {
  try {
    const response = await Axios.get("/user/my-downline");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.post("/investment" , isAuthenticated , investment)
export const makeInvestment = async (data) => {
  try {
    const response = await Axios.post("/user/investment", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.get("/my-investment" , isAuthenticated , myInvestment)
export const getMyInvestment = async () => {
  try {
    const response = await Axios.get("/user/my-investment");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.get("/send-otp", isAuthenticated, sendOtpForWithdrwal);
export const sendOtpForWithdrwal = async () => {
  try {
    const response = await Axios.get("/user/send-otp");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.route("/withdraw-request").post(isAuthenticated, processWithdrawal);
export const processWithdrawal = async (data) => {
  try {
    const response = await Axios.post("/user/payout-request", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.get("/withdrawals-history", isAuthenticated, withdrawalHistory);
export const withdrawalHistory = async () => {
  try {
    const response = await Axios.get("/user/withdrawals-history");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.route("/support/create").post(isAuthenticated, helpAndSupport);
export const helpAndSupport = async (data) => {
  try {
    const response = await Axios.post("/user/support/create", data);
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};
// router.route("/support/messages").get(isAuthenticated, getAllHelpAndSupportHistory);
export const getAllHelpAndSupportHistory = async () => {
  try {
    const response = await Axios.get("/user/support/messages");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};


// router.get("/dashboard" , isAuthenticated , getUserDashboardStats)

export const getUserDashboardStats = async () => {
  try {
    const response = await Axios.get("/user/dashboard");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.get("/get-roi-history" , isAuthenticated , getUserROIHistory)

export const getUserROIHistory = async () => {
  try {
    const response = await Axios.get("/user/get-roi-history");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.get("/get-referral-history" , isAuthenticated , getUserReferralHistory)

export const getUserReferralHistory = async () => {
  try {
    const response = await Axios.get("/user/get-referral-history");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};


export const getRoiOnRoiHistory = async () => {
  try {
    const response = await Axios.get("/user/get-roi-on-roi-history");    
    return response.data;
  } catch (error) {
    return error.response.data;
  }
};

// router.get("/get-token-percentage" , isAuthenticated , getAdminPercentage)

export const getAdminPercentage = async () => {
  try {
    const response = await Axios.get("/user/get-token-percentage");
    return response.data;
  } catch (error) {
    return error.response.data;
  }
}
// router.get("/get-rate",isAuthenticated, getUsdtRate);
export const getUsdtRate = async () => {
  try {
    const res = await Axios.get("/user/get-rate");
    return res.data;
  } catch (error) {
    return error.response.data;
  }
};


// router.get("/get-admin-wallet-address" , isAuthenticated , adminWalletAddress)
export const adminWalletAddress = async () => {
  try {
    const res = await Axios.get("/user/get-admin-wallet-address");
    return res.data;
  }
  catch (error) {
    return error.response.data;
  }
}
