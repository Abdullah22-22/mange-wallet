import { createContext, useContext, useEffect } from "react";
import useAuth from "../hooks/useAuth";


const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const auth = useAuth();

    useEffect(() => {
        auth.renew().catch(() => { })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <AuthContext.Provider value={auth}>
            {children}
        </AuthContext.Provider>
    );

}


export  function useAuthContext(){
    return useContext(AuthContext);
}