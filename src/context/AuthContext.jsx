import { createContext, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

const users = [
  {
    id: 1,
    fullName: "Anthony Black",
    email: "greenauntfunny@gmail.com",
    password: "12345",
    plan: "Pro Monthly",
    storage: "7.2",
    protection: "Excellent",
    darkMode: false,
    notifications: true,
    language: "English",
    accountType: "Admin",
    updated: "2 weeks ago",
  },
  {
    id: 2,
    fullName: "Tony Hart",
    email: "anthonysblack.22@gmail.com",
    password: "12345",
    plan: "Monthly",
    storage: "5.3",
    protection: "Good",
    darkMode: true,
    notifications: true,
    language: "English",
    accountType: "Client",
    updated: "1 day ago",
  },
  {
    id: 3,
    fullName: "Cony Gonzalez",
    email: "constanza.sgg@gmail.com",
    password: "12345",
    plan: "Monthly",
    storage: "9.4",
    protection: "Good",
    darkMode: false,
    notifications: false,
    language: "English",
    accountType: "Client",
    updated: "5 weeks ago",
  },
];

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const login = (email, password) => {
    let newLogin = null;
    let loginInfo = users.find((user) => user.email === email);
    if (loginInfo && password === loginInfo.password) {
      newLogin = loginInfo;
      localStorage.setItem("currentUser", JSON.stringify(loginInfo));
      console.log(`${loginInfo.fullName} logged in`);
    }

    return newLogin;
  };

  const logout = () => {
    setUser(null);
    navigate("/");
    localStorage.setItem("currentUser", null);
    console.log("Logged out");
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
