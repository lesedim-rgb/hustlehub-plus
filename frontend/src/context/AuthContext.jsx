import {
    createContext,
    useContext,
    useState
} from "react";

import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    async function login(email, password) {

        const response =
            await api.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );

        const {
            token,
            user
        } = response.data;

        localStorage.setItem(
            "token",
            token
        );

        setUser(user);

        return response.data;
    }

    function logout() {

        localStorage.removeItem(
            "token"
        );

        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}