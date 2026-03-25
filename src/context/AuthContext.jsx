import { createContext, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

//List of user profiles
const users = [
  {
    id: 1,
    fullName: "Anthony Black",
    email: "anthony@gmail.com",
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
    email: "tony@gmail.com",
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
    email: "cony@gmail.com",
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

/**
 * Function: AuthProvider
 * Purpose: Context for user, setUser, login, and logout
 * @param {object} {children}
 * @returns {object} Context Provider
 */

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  /**
 * Function: login
 * Purpose: Checks user list and if correct, returns user
 * @param {string} email
 * @param {string} password
 * @returns {object} Matching user or null
 */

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

  /**
 * Function: logout
 * Purpose: Sets user to null and sends to login page
 * @param {null}
 * @returns {null}
 */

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

/**
 * Function: useAuth
 * Purpose: Brings context from AuthContext
 * @param {null}
 * @returns {object} Context value={{ user, setUser, login, logout }}
 */

export const useAuth = () => useContext(AuthContext);
