import { useState } from "react";
import { registerUser, loginUser, renewToken } from "../api/api";


export default function useAuth() {

  const [user, setUser] = useState(null);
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

      setUser(data.user || null);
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
      setLoading(true);
      setError(null);

      const data = await renewToken();
      setUser(data.user || null);

      return data;
    } catch (e) {
      setUser(null);
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  return {
    user,
    loading,
    error,
    register,
    login,
    renew,
  };
}

