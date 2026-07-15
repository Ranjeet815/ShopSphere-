import api from "./axios";

export const loginApi = (data) => {
  return api.post("/auth/login", data);
};

export const getUserApi = (token) => {
  return api.get("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};