import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { token, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  return token ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;