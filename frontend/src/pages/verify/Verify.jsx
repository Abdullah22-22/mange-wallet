import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { verifyEmail } from "../../api/api";

function Verify() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token") || "";
  const haStartedRef = useRef(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (haStartedRef.current) return;
    haStartedRef.current = true;

    let isActive = true;

    const verifyUser = async () => {
      try {
        await verifyEmail(token);
        if (!isActive) return;
        navigate("/dashboard", { replace: true });
      } catch (e) {
        if (!isActive) return;
        setError(
          e?.response?.data?.message || "Verification failed. Please try again."
        );
        setLoading(false);
      } finally {
        if (isActive) setLoading(false);
      }
    };

    if (token) {
      verifyUser();
    } else {
      setError("Invalid or missing token.");
      setLoading(false);
    }

    return () => {
      isActive = false;
    };
  }, [token, navigate]);

  return (
    <div style={{ padding: 16 }}>
      {loading ? "Verifying your email..." : error}
    </div>
  );
}

export default Verify;