import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";

export default function PageNotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-6xl font-bold text-slate-200 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Page not found</h2>
      <p className="text-slate-500 mb-8">The page you're looking for doesn't exist.</p>
      <Link to={createPageUrl("Dashboard")}>
        <Button className="bg-emerald-600 hover:bg-emerald-700 rounded-xl">
          Go to Dashboard
        </Button>
      </Link>
    </div>
  );
}
