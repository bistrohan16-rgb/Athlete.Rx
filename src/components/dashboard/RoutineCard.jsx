import { motion } from "framer-motion";
import { Clock, ChevronRight, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function RoutineCard({ routine, onStart, index = 0 }) {
  const typeColors = { prehab: "bg-emerald-100 text-emerald-700", rehab: "bg-blue-100 text-blue-700", warmup: "bg-amber-100 text-amber-700", cooldown: "bg-purple-100 text-purple-700", recovery: "bg-rose-100 text-rose-700" };
  const typeLabels = { prehab: "Prehab", rehab: "Rehab", warmup: "Warm Up", cooldown: "Cool Down", recovery: "Recovery" };
  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}
      className="bg-white rounded-xl md:rounded-2xl p-4 md:p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all group">
      <div className="flex items-center justify-between gap-3 md:gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 md:mb-2">
            <Badge className={`${typeColors[routine.type]} border-0 font-medium text-[10px] md:text-xs px-2 py-0.5`}>{typeLabels[routine.type] || routine.type}</Badge>
            {routine.difficulty && <span className="text-[10px] md:text-xs text-slate-400 capitalize hidden sm:inline">{routine.difficulty}</span>}
          </div>
          <h3 className="font-semibold text-slate-900 truncate text-sm md:text-base">{routine.name}</h3>
          {routine.description && <p className="text-xs md:text-sm text-slate-500 mt-1 line-clamp-1 md:line-clamp-2 hidden sm:block">{routine.description}</p>}
          <div className="flex items-center gap-3 md:gap-4 mt-2 md:mt-3 text-xs md:text-sm text-slate-400">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 md:w-4 md:h-4" />{routine.estimated_duration_minutes || 15}m</span>
            <span className="flex items-center gap-1"><Dumbbell className="w-3.5 h-3.5 md:w-4 md:h-4" />{routine.exercises?.length || 0}</span>
          </div>
        </div>
        <Button onClick={() => onStart(routine)} size="sm" className="bg-slate-900 hover:bg-slate-800 rounded-lg md:rounded-xl group-hover:bg-emerald-600 transition-colors text-xs md:text-sm px-3 md:px-4">
          Start<ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 ml-1" />
        </Button>
      </div>
    </motion.div>
  );
}
