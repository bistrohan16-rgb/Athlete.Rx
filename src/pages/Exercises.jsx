import { useState } from "react";
import { motion } from "framer-motion";
import { Search, X, ChevronLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { EXERCISE_LIBRARY } from "@/lib/exerciseLibrary";

const TYPES = [
  { value: "all", label: "All Types" },
  { value: "stretch", label: "Stretch" },
  { value: "strength", label: "Strength" },
  { value: "mobility", label: "Mobility" },
  { value: "activation", label: "Activation" },
  { value: "balance", label: "Balance" },
  { value: "foam_roll", label: "Foam Roll" },
];

const BODY_PARTS = ["All", "Shoulders", "Back", "Hips", "Knees", "Ankles", "Core", "Hamstrings", "Calves", "Glutes", "Neck", "Chest", "Quads", "Groin"];

const TYPE_COLORS = {
  stretch: "bg-purple-100 text-purple-700",
  strength: "bg-red-100 text-red-700",
  mobility: "bg-blue-100 text-blue-700",
  balance: "bg-amber-100 text-amber-700",
  activation: "bg-emerald-100 text-emerald-700",
  foam_roll: "bg-orange-100 text-orange-700",
};

const TYPE_LABELS = {
  stretch: "Stretch", strength: "Strength", mobility: "Mobility",
  balance: "Balance", activation: "Activation", foam_roll: "Foam Roll",
};

export default function Exercises() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedBodyPart, setSelectedBodyPart] = useState("All");
  const [selectedExercise, setSelectedExercise] = useState(null);

  const filtered = EXERCISE_LIBRARY.filter(ex => {
    const matchesSearch = !search ||
      ex.name.toLowerCase().includes(search.toLowerCase()) ||
      ex.description?.toLowerCase().includes(search.toLowerCase()) ||
      ex.target_areas?.some(a => a.toLowerCase().includes(search.toLowerCase()));
    const matchesType = selectedType === "all" || ex.type === selectedType;
    const matchesBody = selectedBodyPart === "All" ||
      ex.target_areas?.some(a => a.toLowerCase().includes(selectedBodyPart.toLowerCase()));
    return matchesSearch && matchesType && matchesBody;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(createPageUrl("Dashboard"))} className="rounded-xl">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Exercise Library</h1>
              <p className="text-xs text-slate-400">{filtered.length} exercises</p>
            </div>
          </div>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search exercises, muscles, body parts..."
              className="pl-10 h-12 rounded-xl bg-slate-50 border-slate-200" />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          {/* Type filters */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {TYPES.map(type => (
              <button key={type.value} onClick={() => setSelectedType(type.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all flex-shrink-0 ${selectedType === type.value ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"}`}>
                {type.label}
              </button>
            ))}
          </div>
        </div>
        {/* Body part filters */}
        <div className="max-w-6xl mx-auto px-4 pb-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {BODY_PARTS.map(part => (
              <button key={part} onClick={() => setSelectedBodyPart(part)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap flex-shrink-0 transition-all ${selectedBodyPart === part ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
                {part}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400">No exercises found for "{search}"</p>
            <button onClick={() => { setSearch(""); setSelectedType("all"); setSelectedBodyPart("All"); }} className="text-emerald-600 text-sm mt-2 underline">Clear filters</button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((exercise, i) => (
              <motion.div key={exercise.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.03, 0.5) }}
                onClick={() => setSelectedExercise(exercise)}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-pointer group p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={`${TYPE_COLORS[exercise.type]} border-0 text-xs font-medium`}>{TYPE_LABELS[exercise.type]}</Badge>
                  {exercise.difficulty && <span className="text-xs text-slate-400 capitalize">{exercise.difficulty}</span>}
                </div>
                <h3 className="font-semibold text-slate-900 text-sm mb-2 group-hover:text-emerald-600 transition-colors">{exercise.name}</h3>
                <div className="flex flex-wrap gap-1 mb-3">
                  {exercise.target_areas?.slice(0, 3).map(area => (
                    <span key={area} className="text-[10px] bg-slate-50 text-slate-500 px-2 py-0.5 rounded-full">{area}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  {exercise.duration_seconds && <span>⏱ {exercise.duration_seconds}s</span>}
                  {exercise.reps && <span>🔁 {exercise.sets || 3}×{exercise.reps}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Detail sheet */}
      <Sheet open={!!selectedExercise} onOpenChange={() => setSelectedExercise(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedExercise && (
            <div>
              <SheetHeader className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={`${TYPE_COLORS[selectedExercise.type]} border-0`}>{TYPE_LABELS[selectedExercise.type]}</Badge>
                  {selectedExercise.difficulty && <span className="text-xs text-slate-400 capitalize">{selectedExercise.difficulty}</span>}
                </div>
                <SheetTitle className="text-2xl text-left">{selectedExercise.name}</SheetTitle>
              </SheetHeader>
              <div className="space-y-6">
                {/* Target areas */}
                {selectedExercise.target_areas?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">Target Areas</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedExercise.target_areas.map(area => (
                        <span key={area} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm">{area}</span>
                      ))}
                    </div>
                  </div>
                )}
                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  {selectedExercise.duration_seconds && (
                    <div className="bg-slate-50 rounded-xl p-4 text-center">
                      <p className="text-2xl font-bold text-slate-900">{selectedExercise.duration_seconds}s</p>
                      <p className="text-xs text-slate-500 mt-1">Duration</p>
                    </div>
                  )}
                  {selectedExercise.reps && (
                    <div className="bg-slate-50 rounded-xl p-4 text-center">
                      <p className="text-2xl font-bold text-slate-900">{selectedExercise.reps}</p>
                      <p className="text-xs text-slate-500 mt-1">Reps</p>
                    </div>
                  )}
                  {selectedExercise.sets && (
                    <div className="bg-slate-50 rounded-xl p-4 text-center">
                      <p className="text-2xl font-bold text-slate-900">{selectedExercise.sets}</p>
                      <p className="text-xs text-slate-500 mt-1">Sets</p>
                    </div>
                  )}
                </div>
                {/* Description */}
                {selectedExercise.description && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">How to Perform</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedExercise.description}</p>
                  </div>
                )}
                {/* Injury prevention */}
                {selectedExercise.injury_prevention_for?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">Helps Prevent</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedExercise.injury_prevention_for.map(item => (
                        <span key={item} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-lg text-sm">{item}</span>
                      ))}
                    </div>
                  </div>
                )}
                {/* Sports */}
                {selectedExercise.sports?.length > 0 && selectedExercise.sports[0] !== "all" && (
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-2">Recommended For</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedExercise.sports.map(sport => (
                        <span key={sport} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-sm capitalize">{sport.replace("_"," ")}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
