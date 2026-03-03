import { useState } from "react";
import { registerUser, loginUser, renewToken, setAuthToken } from "../api/api";

export default function useAuth() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /*
    ======================================
    Register User
    ======================================
  */
  async function register(payload) {
    try {
      setLoading(true);
      setError(null);
      const data = await registerUser(payload);
      return data;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  /*
    ======================================
    Login User
    ======================================
  */
  async function login(payload) {
    try {
      setLoading(true);
      setError(null);
      const data = await loginUser(payload);

      if (data.user) {
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      
      setAuthToken(data.token); 
      return data;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  /*
    ======================================
    Renew Access Token
    ======================================
  */
  async function renew() {
    try {
      
      const data = await renewToken();
      
      if (data.user) {
        setUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      
      if (data.token) {
        setAuthToken(data.token);
      }

      return data;
    } catch (e) {
      setUser(null);
      setAuthToken(null);
      localStorage.removeItem("user");
      setError(e);
      throw e;
    }
  }
  function logout() {
    setUser(null);
    setAuthToken(null);
    localStorage.removeItem("user");
  }

  return {
    user,
    loading,
    error,
    register,
    login,
    renew,
    logout,
  };
}