import { useEffect, useState } from "react";
import { getTrueLayerSpendingDashboard, renewToken, tlGetAccounts, tlSelectAccount } from "../api/api";


export default function useTrueLayerSpendingDashboard(currency = "GBP") {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    /*
    ======================================
    Load TrueLayer Spending Dashboard Data
    ======================================
  */

    useEffect(() => {
        let mounted = true;

        async function load() {
            try {
                setLoading(true);
                setError(null);

                await renewToken();
                const accounts = await tlGetAccounts();
        if (!accounts || accounts.length === 0) {
          throw new Error("No TrueLayer accounts available");
        }

        await tlSelectAccount(accounts[0].id);

                const d = await getTrueLayerSpendingDashboard(currency);

                if (mounted) {
                    setData(d);
                }
            } catch (err) {
                const status = err?.response?.status;

                if (mounted) {
                    if (status === 401) {
                        console.log("No session - user not logged in");
                    }

                    setError(err);
                    setData(null);
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }
        load();
        return () => {
            mounted = false;
        };
    }, [currency]);

    return {
        data,
        loading,
        error
    };
}