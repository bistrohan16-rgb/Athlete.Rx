import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Clock, Repeat, Target } from "lucide-react";

export default function ExerciseCard({ exercise, onClick, index = 0 }) {
  const typeColors = { stretch: "bg-purple-100 text-purple-700", strength: "bg-red-100 text-red-700", mobility: "bg-blue-100 text-blue-700", balance: "bg-amber-100 text-amber-700", activation: "bg-emerald-100 text-emerald-700", foam_roll: "bg-orange-100 text-orange-700" };
  const typeLabels = { stretch: "Stretch", strength: "Strength", mobility: "Mobility", balance: "Balance", activation: "Activation", foam_roll: "Foam Roll" };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-lg hover:border-slate-200 transition-all cursor-pointer group">
      {exercise.image_url && <div className="aspect-video bg-slate-100 overflow-hidden"><img src={exercise.image_url} alt={exercise.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Badge className={`${typeColors[exercise.type]} border-0 text-xs font-medium`}>{typeLabels[exercise.type] || exercise.type}</Badge>
          {exercise.difficulty && <span className="text-xs text-slate-400 capitalize">{exercise.difficulty}</span>}
        </div>
        <h3 className="font-semibold text-slate-900 line-clamp-1">{exercise.name}</h3>
        {exercise.target_areas?.length > 0 && <div className="flex items-center gap-1 mt-2 text-xs text-slate-500"><Target className="w-3 h-3" />{exercise.target_areas.slice(0,3).join(", ")}</div>}
        <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
          {exercise.duration_seconds && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{exercise.duration_seconds}s</span>}
          {exercise.reps && <span className="flex items-center gap-1"><Repeat className="w-3 h-3" />{exercise.sets || 1}x{exercise.reps}</span>}
        </div>
      </div>
    </motion.div>
  );
}
