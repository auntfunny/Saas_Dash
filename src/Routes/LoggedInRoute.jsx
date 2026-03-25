import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function LoggedInRoute({ children }) {
  const navigate = useNavigate();
  const {setUser} = useAuth();

  useEffect(() => {
    
        const localData = localStorage.getItem("currentUser");
        const currentUser = JSON.parse(localData);
        if(currentUser){
            setUser(currentUser);
            navigate(`/home`);
        }
    
  }, []);

  return children;
  
}

export default LoggedInRoute;
