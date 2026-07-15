import { createContext, useContext, useEffect, useState } from "react";
import useAuthService from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const { login: loginApi, getCurrentUser } = useAuthService();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("accessToken");

  // Login
  const login = async (credentials) => {
    const { data } = await loginApi(credentials);

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    const userResponse = await getCurrentUser(data.accessToken);

    setUser(userResponse.data);

    return data;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    setUser(null);
  };

  // Get Logged-in User
  const fetchUser = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await getCurrentUser(token);

      setUser(data);
    } catch (error) {
      console.error(error);

      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;