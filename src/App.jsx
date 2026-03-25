import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProtectedRoute from "./Routes/ProtectedRoute";
import LoggedInRoute from "./Routes/LoggedInRoute";

/**
 * Function: App
 * Purpose: Shows all of the app and maneges Routes
 * @param {null}
 * @returns {object} React object
 */

function App() {
  return (
    <div className="font-Rubik">
      <Routes>
        <Route
          path="/"
          element={
            <LoggedInRoute>
              <Login />
            </LoggedInRoute>
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
