import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Function: ProtectedRoute
 * Purpose: Redirects to Login Page when there is no current user
 * @param {children} children
 * @returns {children} children
 */

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" />; 
  return children; 
}

export default ProtectedRoute