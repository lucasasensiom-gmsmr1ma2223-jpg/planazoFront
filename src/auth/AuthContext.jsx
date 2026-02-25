import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { apiLogin, apiMe, apiRegister } from "../api/auth.api";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("planazo_token") || "");
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);

  const isAuthed = !!token;

  useEffect(() => {
    async function boot() {
      try {
        if (!token) return;
        // Si el token está roto o expirado, fuera.
        try {
          const payload = jwtDecode(token);
          if (payload?.exp && Date.now() >= payload.exp * 1000) {
            logout();
            return;
          }
        } catch {
          logout();
          return;
        }
        const me = await apiMe();
        setUser(me.user || me);
      } finally {
        setBooting(false);
      }
    }
    boot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  function saveToken(t) {
    setToken(t);
    localStorage.setItem("planazo_token", t);
  }

  function logout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("planazo_token");
  }

  async function login(email, password) {
    const res = await apiLogin({ email, password });
    saveToken(res.token);
    // opcional: si backend devuelve user, guárdalo:
    if (res.user) setUser(res.user);
    return res;
  }

  async function register(name, email, password) {
    const res = await apiRegister({ name, email, password });
    // Algunos backends devuelven token al registrarse. Si el tuyo no, no pasa nada.
    if (res.token) saveToken(res.token);
    return res;
  }

  const value = useMemo(
    () => ({ token, user, setUser, isAuthed, booting, login, register, logout }),
    [token, user, isAuthed, booting]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  return useContext(AuthCtx);
}