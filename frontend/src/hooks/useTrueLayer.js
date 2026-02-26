import { useState } from "react";
import {
  tlStart,
  tlGetAccounts,
  tlSelectAccount,
  tlGetSelectedAccount,
  tlGetTransactions
} from "../api/api.js";

export default function useTrueLayer() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);



  /*
  ======================================
  Start TrueLayer OAuth Flow
  ======================================
*/
  async function startAuth() {
    try {
      setLoading(true);
      setError(null);

      const data = await tlStart();

      if (!data?.ok || !data?.authUrl) {
        throw new Error(data?.message || "Failed to start TrueLayer");
      }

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
   Fetch User TrueLayer Accounts
   ======================================
 */
  async function fetchAccounts() {
    try {
      setLoading(true);
      setError(null);

      const data = await tlGetAccounts();
      if (!data?.ok) throw new Error(data?.message || "Failed to get accounts");

      const results = data?.data?.results || data?.data || [];
      return results;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }
  /*
     ======================================
     Select TrueLayer Account
     ======================================
   */
  async function selectAccount(accountId) {
    try {
      setLoading(true);
      setError(null);

      const data = await tlSelectAccount(accountId);
      if (!data?.ok) throw new Error(data?.message || "Failed to select account");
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
   Get Currently Selected Account
   ======================================
 */
  async function getSelectedAccount() {
    try {
      setLoading(true);
      setError(null);

      const data = await tlGetSelectedAccount();
      if (!data?.ok) throw new Error(data?.message || "Failed to get selected account");
      return data.data;
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }

  }

  /*
   ======================================
   Fetch TrueLayer Transactions
   ======================================
 */
  async function fetchTransactions(params) {
    try {
      setLoading(true);
      setError(null);
      const data = await tlGetTransactions(params);
      if (!data?.ok) {
        throw new Error(data?.message || "Failed to get transactions");
      }
      return data.transactions || data.raw || [];
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setLoading(false);
    }
  }


  return {
    startAuth,
    fetchAccounts,
    selectAccount,
    getSelectedAccount,
    fetchTransactions,
    loading,
    error
  };
}