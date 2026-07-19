import axios from "axios";
import store from "../redux/store";
import Swal from "sweetalert2";
import logo from "../assets/logo.png";

export const mainContant = {
  appName: "Charity",
  appURL: "",
  logo: logo,
  contactNo: "+91 7069555773",
  email: "hkudarha@gmail.com",
  address: "Navsari bilimora Gujarat, India - 396321",
};

export const backendConfig = {
  // base: "http://10.51.208.62:5051/api",
  // origin: "http://10.51.208.62:5051",

  base: "https://finn-ieix.onrender.com/api",
  origin: "https://finn-ieix.onrender.com",
};

export const Axios = axios.create({ 
  baseURL: backendConfig.base,
  timeout: 15000, // optional (15s)
});

Axios.interceptors.request.use(
  (config) => {
    const state = store.getState();

    const token =
      state?.auth?.token || sessionStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

Axios.interceptors.response.use(
  (response) => response,

  async (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      if (!window.__sessionExpiredShown) {
        window.__sessionExpiredShown = true;

        await Swal.fire({
          icon: "error",
          title: "Session Expired",
          text: "Please login again",
        });

        sessionStorage.clear();
        window.location.href = "/login";
      }
    }

  

    if (!error.response) {
      Swal.fire("Error", "Network error", "error");
    }

    return Promise.reject(error);
  }
);