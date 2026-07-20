import { useState } from "react";
import { entities } from "@/api/supabaseClient";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";
import RoutineCard from "@/components/dashboard/RoutineCard";
import WorkoutPlayer from "@/components/workout/WorkoutPlayer";

const TYPES = [
  { value: "all", label: "All" },
  { value: "prehab", label: "Prehab" },
  { value: "rehab", label: "Rehab" },
  { value: "warmup", label: "Warm Up" },
  { value: "cooldown", label: "Cool Down" },
  { value: "recovery", label: "Recovery" },
];

export default function Routines() {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("all");
  const [showPlayer, setShowPlayer] = useState(false);
  const [activeRoutine, setActiveRoutine] = useState(null);
  const [activeExercises, setActiveExercises] = useState([]);

  const { data: routines = [], isLoading } = useQuery({
    queryKey: ["routines"],
    queryFn: () => entities.Routine.list(),
  });

  const { data: exercises = [] } = useQuery({
    queryKey: ["exercises"],
    queryFn: () => entities.Exercise.list(),
  });

  const filteredRoutines =
    selectedType === "all"
      ? routines
      : routines.filter((r) => r.type === selectedType);

  const startRoutine = (routine) => {
    const routineExercises = (routine.exercises || [])
      .map((re) => ({
        id: re.exercise_id || re.name,
        name: re.name,
        description: re.description,
        type: re.type,
        target_areas: re.target_areas || [],
        difficulty: re.difficulty,
        duration_seconds: re.duration_seconds || null,
        reps: re.reps || null,
        sets: re.sets || null,
      }))
      .filter((ex) => ex.name);
    const fallback = exercises.slice(0, 5);
    setActiveExercises(routineExercises.length > 0 ? routineExercises : fallback);
    setActiveRoutine(routine);
    setShowPlayer(true);
  };

  const handleWorkoutComplete = async (logData) => {
    await entities.WorkoutLog.create(logData);
    setShowPlayer(false);
    setActiveRoutine(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(createPageUrl("Dashboard"))}
                className="rounded-xl"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-bold text-slate-900">My Routines</h1>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {TYPES.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  selectedType === type.value
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
          </div>
        ) : filteredRoutines.length === 0 ? (
          <div className="text-center py-20">
            <Sparkles className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 mb-4">No routines in this category</p>
            <Button
              onClick={() => navigate(createPageUrl("Dashboard"))}
              className="bg-emerald-600 hover:bg-emerald-700 rounded-xl"
            >
              Go to Dashboard
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {filteredRoutines.map((routine, i) => (
                <RoutineCard
                  key={routine.id}
                  routine={routine}
                  onStart={startRoutine}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {showPlayer && activeRoutine && (
        <WorkoutPlayer
          routine={activeRoutine}
          exercises={activeExercises}
          onComplete={handleWorkoutComplete}
          onClose={() => {
            setShowPlayer(false);
            setActiveRoutine(null);
          }}
        />
      )}
    </div>
  );
}
