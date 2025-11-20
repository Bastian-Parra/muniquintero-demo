import api from "./axios.js";

export const startShift = async (shift_id, user_id) => {
  const res = await api.post("/api/shiftsession/start", { shift_id, user_id });
  return res.data;
};

export const closeShift = async (session_id) => {
  const res = await api.post("/api/shiftsession/close", { session_id });
  return res.data;
};

export const getActiveSessions = async () => {
  const res = await api.get("/api/shiftsession/active");
  return res.data;
};

export const getActiveUsers = async () => {
  const res = await api.get("/api/shiftsession/active-users");
  return res.data.activeSessions;
};

export const getShiftHistory = async () => {
  const res = await api.get("/api/shiftsession/all");
  return res.data;
};