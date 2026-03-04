import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import AuthCallback from "./pages/AuthCallback";
import CreateMessage from "./pages/CreateMessage";
import DatabaseMessages from "./pages/DatabaseMessages";
import RedisMessages from "./pages/RedisMessages";
import QueueMonitor from "./pages/QueueMonitor";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/auth/callback" element={<AuthCallback />} />

          {/* Protected routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Navbar />
                <Routes>
                  <Route path="/" element={<CreateMessage />} />
                  <Route path="/database-messages" element={<DatabaseMessages />} />
                  <Route path="/redis-messages" element={<RedisMessages />} />
                  <Route path="/queue-monitor" element={<QueueMonitor />} />
                </Routes>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
