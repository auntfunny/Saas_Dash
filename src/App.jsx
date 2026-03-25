import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProtectedRoute from "./Routes/ProtectedRoute";
import LoggedInRoute from "./Routes/LoggedInRoute";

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
