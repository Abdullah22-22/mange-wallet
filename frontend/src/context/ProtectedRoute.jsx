import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthContext } from "./AuthContext";


export default function ProtectedRoute({ redirectTo = "/" }) {
    const { user, loading } = useAuthContext();
    const location = useLocation();

    if (loading) {
        return <div style={{ padding: 16 }}>Loading...</div>;
    }

    if (!user) {
        return (
            <Navigate
                to={redirectTo}
                replace
                state={{ from: location.pathname }}
            />
        );
    }
    return <Outlet />;
}