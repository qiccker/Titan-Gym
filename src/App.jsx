import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./components/dashboard/Dashboard";
import Login from "./pages/Login";
import Members from "./pages/Members";
import Classes from "./pages/Classes";
import Equipment from "./pages/Equipment";
import Finance from "./pages/Finance";
import Settings from "./pages/Settings";
import Membership from "./pages/Membership";
import Store from "./pages/Store";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <AuthProvider>
      <Toaster theme="dark" position="bottom-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Protected Routes */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/store" element={<Store />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
