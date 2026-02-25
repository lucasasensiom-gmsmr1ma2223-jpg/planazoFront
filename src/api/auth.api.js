import { http } from "./http";

export async function apiRegister(payload) {
  const { data } = await http.post("/auth/register", payload);
  return data;
}

export async function apiLogin(payload) {
  const { data } = await http.post("/auth/login", payload);
  return data;
}

export async function apiMe() {
  const { data } = await http.get("/users/me");
  return data;
}