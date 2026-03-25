import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Function: LoggedInRoute
 * Purpose: Redirects to Home Page when there is a current user
 * @param {children} children
 * @returns {children} children
 */

function LoggedInRoute({ children }) {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  //Checks local storage and sets user and sends to home page
  useEffect(() => {
    const localData = localStorage.getItem("currentUser");
    const currentUser = JSON.parse(localData);
    if (currentUser) {
      setUser(currentUser);
      navigate(`/home`);
    }
  }, []);

  return children;
}

export default LoggedInRoute;
