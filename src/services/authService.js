import api from "./api";

// POST /auth/signup
export const signup = async (data) => {
  console.log("signup", data);
  const res = await api.post("/auth/signup", data);
  return res.data;
};

// POST /auth/confirm
export const confirmSignup = async (data) => {
  console.log("confirm", data);
  const res = await api.post("/auth/confirm", data);
  console.log("confirm", res);
  return res.data;
};

// POST /auth/login
export const login = async (data) => {
  // server must set HttpOnly refresh cookie; response returns accessToken
  const res = await api.post("/auth/login", data);
  return res.data;
};

// POST /auth/refresh
export const refresh = async () => {
  // uses cookie (withCredentials). returns { accessToken }
  const res = await api.post("/auth/refresh");
  return res.data;
};

// POST /auth/logout
export const logout = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};

// GET /auth/me
export const getMe = async () => {
  const res = await api.get("/auth/me");
  console.log("getme"+res.data);
  return res.data;
};

// POST /auth/forgot-password
export const forgotPassword = async (data) => {
  console.log("forgotPassword", data);
  const res = await api.post("/auth/forgot-password", data);
  return res.data;
};

// POST /auth/reset-password
export const resetPassword = async (data) => {
  console.log("resetPassword", data);
  const res = await api.post("/auth/reset-password", data);
  return res.data;
};

// POST /auth/resend
export const resendConfirmationCode = async (data) => {
  console.log("resendConfirmationCode", data);
  const res = await api.post("/auth/resend", data);
  return res.data;
};
