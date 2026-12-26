
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

const AuthContext = createContext(null);

const API_URL =
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000/api";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Verify the saved token when the app opens
    useEffect(() => {
        const verifyUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `${API_URL}/auth/me`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    localStorage.removeItem("token");
                    setUser(null);
                } else {
                    setUser(data.user);
                }
            } catch (error) {
                console.error(
                    "Session verification failed:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, []);

    // Register or log in using the backend
    const authenticate = async (endpoint, formData) => {
        const response = await fetch(
            `${API_URL}/auth/${endpoint}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Authentication failed."
            );
        }

        localStorage.setItem("token", data.token);
        setUser(data.user);

        return data;
    };

    const register = (formData) =>
        authenticate("register", formData);

    const login = (formData) =>
        authenticate("login", formData);

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                register,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);


