import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function UserNotRegisteredError() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Account not found</h2>
      <p className="text-slate-500 mb-8">We couldn't find an account associated with your login. Please sign up first.</p>
      <Link to="/login">
        <Button className="bg-emerald-600 hover:bg-emerald-700 rounded-xl">
          Go to Login
        </Button>
      </Link>
    </div>
  );
}
