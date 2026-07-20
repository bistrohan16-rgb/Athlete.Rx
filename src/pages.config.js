import Layout from "@/components/Layout";
import Home from "@/pages/Home";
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
import Login from "@/pages/Login";

export const pagesConfig = {
  Layout,
  mainPage: "Home",
  Pages: {
    Home,
    Dashboard,
    CoachDashboard,
    AICoach,
    DietPlan,
    Exercises,
    Profile,
    Routines,
    SportPlans,
    Testing,
    Pricing,
    Login,
  },
};
