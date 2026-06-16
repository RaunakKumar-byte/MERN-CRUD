import api from "../api/axios";

export const registerUser = async (userData) => {
  const res = await api.post("/auth/register", userData);
  return res.data;
};

export const loginUser = async (userData) => {
  const res = await api.post("/auth/login", userData);

  localStorage.setItem("token", res.data.token);

  return res.data;
};

export const logout = () => {
  localStorage.removeItem("token");
};