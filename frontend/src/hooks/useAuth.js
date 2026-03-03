import { useState } from "react";
import {
  registerUser,
  loginUser,
  renewToken,
  changePassword,
  forgotPassword,
  resetPassword,
  getUser,
  updateUser,
  deleteAccount,
  setAuthToken
} from "../api/api";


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

  /*
   ======================================
   Get Current User
   ======================================
 */
  async function getMe() {
    try {
      setLoading(true);
      setError(null);
      const data = await getUser();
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
    Update User
    ======================================
  */
  async function updateUserByid(payload) {
    try {
      setLoading(true);
      setError(null);
      const data = await updateUser(payload);
      setUser((prev) => ({
        ...prev,
        ...data.user,
      }));
      return data;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false)
    }
  }
  /*
   ======================================
   Delete Account
   ======================================
 */
  async function deleteAccountById() {
    try {
      setLoading(true);
      setError(null);
      const data = await deleteAccount();
      setUser(null);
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
    Change Password (Logged In)
    ======================================
  */
  async function changePasswordById(payload) {
    try {
      setLoading(true);
      setError(null);
      const data = await changePassword(payload);
      return data
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }

  /*
  ======================================
  Forgot Password
  ======================================
*/
  async function forgotPasswordById(payload) {
    try {
      setLoading(true);
      setError(null);

      const data = await forgotPassword(payload);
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
  Reset Password
  ======================================
*/
  async function resetPasswordById(payload) {
    try {
      setLoading(true);
      setError(null);

      const data = await resetPassword(payload);
      return data;
    } catch (e) {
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
    logout,
    getMe,
    updateUserByid,
    deleteAccountById,
    changePasswordById,
    forgotPasswordById,
    resetPasswordById
  };
}