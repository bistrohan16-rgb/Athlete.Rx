import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/lib/AuthContext";
import { queryClientInstance } from "@/lib/query-client";
import NavigationTracker from "@/lib/NavigationTracker";
import PageNotFound from "@/lib/PageNotFound";
import { Toaster } from "@/components/ui/toaster";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import CoachDashboard from "@/pages/CoachDashboard";
import AICoach from "@/pages/AICoach";
import DietPlan from "@/pages/DietPlan";
import Exercises from "@/pages/Exercises";
import Profile from "@/pages/Profile";
import Routines from "@/pages/Routines";
import SportPlans from "@/pages/SportPlans";
import Testing from "@/pages/Testing";
import Pricing from "@/pages/Pricing";

function ProtectedRoute({ children }) {
  const { user, isLoadingAuth } = useAuth();
  const location = useLocation();

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/login?redirect=${location.pathname}`} replace />;
  }

  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/Pricing" element={<Pricing />} />
      <Route path="/Dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/CoachDashboard" element={<ProtectedRoute><CoachDashboard /></ProtectedRoute>} />
      <Route path="/AICoach" element={<ProtectedRoute><AICoach /></ProtectedRoute>} />
      <Route path="/DietPlan" element={<ProtectedRoute><DietPlan /></ProtectedRoute>} />
      <Route path="/Exercises" element={<ProtectedRoute><Exercises /></ProtectedRoute>} />
      <Route path="/Profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/Routines" element={<ProtectedRoute><Routines /></ProtectedRoute>} />
      <Route path="/SportPlans" element={<ProtectedRoute><SportPlans /></ProtectedRoute>} />
      <Route path="/Testing" element={<ProtectedRoute><Testing /></ProtectedRoute>} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClientInstance}>
      <AuthProvider>
        <Router>
          <NavigationTracker />
          <AppRoutes />
          <Toaster />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}
