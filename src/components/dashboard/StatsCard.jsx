import { motion } from "framer-motion";
export default function StatsCard({ icon: Icon, label, value, subtitle, color = "emerald" }) {
  const colorClasses = { emerald: "bg-emerald-500/10 text-emerald-600", blue: "bg-blue-500/10 text-blue-600", amber: "bg-amber-500/10 text-amber-600", rose: "bg-rose-500/10 text-rose-600" };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-slate-500 text-xs md:text-sm font-medium">{label}</p>
          <p className="text-2xl md:text-3xl font-bold text-slate-900 mt-0.5 md:mt-1">{value}</p>
          {subtitle && <p className="text-slate-400 text-[10px] md:text-xs mt-0.5 md:mt-1 truncate">{subtitle}</p>}
        </div>
        <div className={`p-2 md:p-3 rounded-lg md:rounded-xl ${colorClasses[color]} flex-shrink-0`}><Icon className="w-4 h-4 md:w-5 md:h-5" /></div>
      </div>
    </motion.div>
  );
}
