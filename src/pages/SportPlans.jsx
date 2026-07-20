import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Clock, Target, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

const PLANS_DATA = {
  running: { name: "Running", emoji: "🏃", color: "bg-blue-500", plans: [
    { name: "Runner's Knee Prevention", type: "prehab", duration: 15, exercises: [{ name: "Hip Flexor Stretch", sets: 2, duration: 30, area: "Hips" }, { name: "IT Band Foam Roll", sets: 2, duration: 60, area: "Knees" }, { name: "Calf Raises", sets: 3, reps: 15, area: "Calves" }, { name: "Glute Bridge", sets: 3, reps: 12, area: "Glutes" }] },
    { name: "Post-Run Recovery", type: "cooldown", duration: 10, exercises: [{ name: "Standing Quad Stretch", sets: 2, duration: 30, area: "Quads" }, { name: "Hamstring Stretch", sets: 2, duration: 30, area: "Hamstrings" }, { name: "Pigeon Pose", sets: 2, duration: 45, area: "Hips" }] }
  ]},
  basketball: { name: "Basketball", emoji: "🏀", color: "bg-orange-500", plans: [
    { name: "Jump Training Prep", type: "warmup", duration: 15, exercises: [{ name: "Ankle Circles", sets: 2, duration: 30, area: "Ankles" }, { name: "Lateral Band Walks", sets: 3, reps: 12, area: "Hips" }, { name: "Box Step-Ups", sets: 3, reps: 10, area: "Knees" }, { name: "Shoulder Rotation", sets: 2, duration: 30, area: "Shoulders" }] },
    { name: "Ankle Stability Routine", type: "prehab", duration: 12, exercises: [{ name: "Single-Leg Balance", sets: 3, duration: 30, area: "Ankles" }, { name: "Calf Raises", sets: 3, reps: 20, area: "Calves" }, { name: "Peroneal Stretch", sets: 2, duration: 30, area: "Ankles" }] }
  ]},
  football: { name: "Football", emoji: "⚽", color: "bg-emerald-500", plans: [
    { name: "Hamstring Prevention", type: "prehab", duration: 12, exercises: [{ name: "Nordic Curls", sets: 3, reps: 8, area: "Hamstrings" }, { name: "Hamstring Stretch", sets: 3, duration: 40, area: "Hamstrings" }, { name: "Hip Flexor Stretch", sets: 2, duration: 30, area: "Hips" }] },
    { name: "Groin & Adductor Care", type: "prehab", duration: 10, exercises: [{ name: "Copenhagen Plank", sets: 3, duration: 20, area: "Groin" }, { name: "Adductor Stretch", sets: 3, duration: 30, area: "Groin" }, { name: "Side-Lying Hip Abduction", sets: 3, reps: 15, area: "Hips" }] }
  ]},
  tennis: { name: "Tennis", emoji: "🎾", color: "bg-yellow-500", plans: [
    { name: "Shoulder Maintenance", type: "prehab", duration: 15, exercises: [{ name: "Internal Rotation", sets: 3, reps: 15, area: "Shoulders" }, { name: "Sleeper Stretch", sets: 3, duration: 30, area: "Shoulders" }, { name: "Scapular Squeezes", sets: 3, reps: 15, area: "Upper Back" }] }
  ]},
  swimming: { name: "Swimming", emoji: "🏊", color: "bg-blue-400", plans: [
    { name: "Shoulder Mobility Routine", type: "mobility", duration: 15, exercises: [{ name: "Band Pull-Aparts", sets: 3, reps: 15, area: "Shoulders" }, { name: "Thoracic Rotation", sets: 3, duration: 30, area: "Upper Back" }, { name: "Lat Stretch", sets: 2, duration: 40, area: "Back" }] }
  ]},
  cycling: { name: "Cycling", emoji: "🚴", color: "bg-teal-500", plans: [
    { name: "Cyclist Hip Opener", type: "prehab", duration: 12, exercises: [{ name: "Hip Flexor Lunge Stretch", sets: 3, duration: 40, area: "Hips" }, { name: "Pigeon Pose", sets: 2, duration: 45, area: "Hips" }, { name: "Quad Stretch", sets: 2, duration: 30, area: "Quads" }] }
  ]},
  weightlifting: { name: "Weightlifting", emoji: "🏋️", color: "bg-slate-500", plans: [
    { name: "Powerlifting Warm-Up", type: "warmup", duration: 15, exercises: [{ name: "Hip Mobility Flow", sets: 2, duration: 40, area: "Hips" }, { name: "Thoracic Extension", sets: 3, duration: 30, area: "Upper Back" }, { name: "Ankle Dorsiflexion", sets: 2, duration: 30, area: "Ankles" }] }
  ]},
  rugby: { name: "Rugby", emoji: "🏉", color: "bg-purple-500", plans: [
    { name: "Neck & Upper Body Prep", type: "prehab", duration: 15, exercises: [{ name: "Neck Strengthening", sets: 3, reps: 10, area: "Neck" }, { name: "Trap Stretch", sets: 2, duration: 30, area: "Neck" }, { name: "Shoulder Stability", sets: 3, reps: 12, area: "Shoulders" }] }
  ]},
};

const ALL_SPORTS = Object.keys(PLANS_DATA);
const typeColors = { prehab: "bg-emerald-100 text-emerald-700", warmup: "bg-amber-100 text-amber-700", cooldown: "bg-blue-100 text-blue-700", mobility: "bg-purple-100 text-purple-700" };

export default function SportPlans() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [expandedPlan, setExpandedPlan] = useState(null);

  const sportData = selected ? PLANS_DATA[selected] : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={selected ? () => { setSelected(null); setExpandedPlan(null); } : () => navigate(createPageUrl("Dashboard"))} className="rounded-xl"><ChevronLeft className="w-5 h-5" /></Button>
          <div><h1 className="text-xl font-bold text-slate-900">{selected ? sportData?.name + " Plans" : "Sport-Specific Plans"}</h1><p className="text-xs text-slate-500">{selected ? `${sportData?.plans.length} programs` : `${ALL_SPORTS.length} sports`}</p></div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {ALL_SPORTS.map((sport, i) => {
                const data = PLANS_DATA[sport];
                return (
                  <motion.button key={sport} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} onClick={() => setSelected(sport)}
                    className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all text-left group">
                    <div className={`w-12 h-12 ${data.color} rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-105 transition-transform`}>{data.emoji}</div>
                    <h3 className="font-semibold text-slate-900 text-sm mb-1">{data.name}</h3>
                    <p className="text-xs text-slate-400">{data.plans.length} programs</p>
                    <div className="flex items-center justify-end mt-3"><ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors" /></div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <motion.div key="plans" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              {sportData?.plans.map((plan, i) => (
                <motion.div key={plan.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="p-5 flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${typeColors[plan.type] || "bg-slate-100 text-slate-700"}`}>{plan.type}</span>
                        <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" />{plan.duration} min</span>
                      </div>
                      <h3 className="font-bold text-slate-900">{plan.name}</h3>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><Dumbbell className="w-3 h-3" />{plan.exercises.length} exercises</p>
                    </div>
                    <button onClick={() => setExpandedPlan(expandedPlan === plan.name ? null : plan.name)} className="text-slate-400 hover:text-slate-600 mt-1">
                      {expandedPlan === plan.name ? <ChevronLeft className="w-5 h-5 rotate-90" /> : <ChevronRight className="w-5 h-5" />}
                    </button>
                  </div>
                  <AnimatePresence>
                    {expandedPlan === plan.name && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-slate-100">
                        <div className="p-5 space-y-3">
                          {plan.exercises.map((ex, j) => (
                            <div key={j} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                              <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-sm font-bold text-slate-400 shadow-sm flex-shrink-0">{j+1}</div>
                              <div className="flex-1 min-w-0"><p className="font-medium text-slate-900 text-sm">{ex.name}</p><p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5"><Target className="w-3 h-3" />{ex.area}</p></div>
                              <div className="text-xs text-slate-500 font-medium flex-shrink-0">{ex.duration ? `${ex.duration}s` : ex.reps ? `${ex.sets}×${ex.reps}` : ""}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
