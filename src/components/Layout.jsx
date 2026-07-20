import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth } from "@/api/supabaseClient";
import { useSubscription } from "@/hooks/useSubscription";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard, Dumbbell, BookOpen, User, LogOut,
  Activity, Trophy, Apple, MessageCircle, Crown,
  Sparkles, FlaskConical
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isCoach, isPremium } = useSubscription();

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "Dashboard" },
    { name: "Sport Plans", icon: Trophy, path: "SportPlans" },
    { name: "Diet Plan", icon: Apple, path: "DietPlan" },
    { name: "AI Coach", icon: MessageCircle, path: "AICoach" },
    { name: "Testing", icon: FlaskConical, path: "Testing" },
    { name: "Routines", icon: BookOpen, path: "Routines" },
    { name: "Exercises", icon: Dumbbell, path: "Exercises" },
    ...(isCoach ? [{ name: "Athletes", icon: Crown, path: "CoachDashboard" }] : []),
    { name: "Profile", icon: User, path: "Profile" },
  ];

  const isActive = (path) => {
    const p = `/${path}`;
    return location.pathname === p || location.pathname === p + "/";
  };

  const handleLogout = async () => {
    try { await auth.logout(); } catch (_) {}
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      {/* Desktop top nav */}
      <div className="hidden md:block fixed top-0 left-0 right-0 bg-white border-b border-slate-200 z-40">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/Dashboard" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900">Athlete<span className="text-emerald-600">Rx</span></span>
          </Link>

          <div className="flex items-center gap-0.5 overflow-x-auto">
            {navItems.map(item => (
              <Link key={item.name} to={createPageUrl(item.path)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  isActive(item.path)
                    ? "text-emerald-600 bg-emerald-50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}>
                <item.icon className="w-3.5 h-3.5" />{item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {!isPremium && (
              <Link to="/Pricing" className="flex items-center gap-1.5 text-xs font-semibold bg-amber-500 text-white px-3 py-1.5 rounded-full hover:bg-amber-600 transition-all">
                <Sparkles className="w-3.5 h-3.5" />Upgrade
              </Link>
            )}
            {isCoach && (
              <span className="flex items-center gap-1.5 text-xs font-semibold bg-violet-100 text-violet-700 px-3 py-1.5 rounded-full">
                <Crown className="w-3.5 h-3.5" />Coach
              </span>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-slate-300 transition-colors">
                  <User className="w-4 h-4 text-slate-600" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link to="/Profile" className="cursor-pointer flex items-center"><User className="w-4 h-4 mr-2" />Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/Pricing" className="cursor-pointer flex items-center"><Sparkles className="w-4 h-4 mr-2" />Plans & Pricing</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
                  <LogOut className="w-4 h-4 mr-2" />Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Page content */}
      <div className="md:pt-14">{children}</div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 md:hidden z-40" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex justify-around items-center h-14 px-2">
          {navItems.slice(0, 6).map(item => (
            <Link key={item.name} to={createPageUrl(item.path)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
                isActive(item.path) ? "text-emerald-600" : "text-slate-400"
              }`}>
              <item.icon className="w-5 h-5" />
              <span className="text-[9px] mt-0.5 font-medium">{item.name}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
