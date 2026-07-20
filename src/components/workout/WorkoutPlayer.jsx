import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, SkipForward, SkipBack, Check, Clock, Dumbbell, ChevronRight, Frown, Meh, Smile, SmilePlus, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const PAIN_LEVELS = [
  { value: 0, label: "No pain", icon: SmilePlus, color: "text-emerald-500 bg-emerald-50 border-emerald-200" },
  { value: 1, label: "Very mild", icon: Smile, color: "text-green-500 bg-green-50 border-green-200" },
  { value: 2, label: "Mild", icon: Smile, color: "text-lime-500 bg-lime-50 border-lime-200" },
  { value: 3, label: "Moderate", icon: Meh, color: "text-amber-500 bg-amber-50 border-amber-200" },
  { value: 4, label: "Significant", icon: Frown, color: "text-orange-500 bg-orange-50 border-orange-200" },
  { value: 5, label: "Severe", icon: Frown, color: "text-red-500 bg-red-50 border-red-200" },
];

const FEELINGS = [
  { value: "great", label: "Great!", color: "bg-emerald-500" },
  { value: "good", label: "Good", color: "bg-green-500" },
  { value: "okay", label: "Okay", color: "bg-amber-500" },
  { value: "tired", label: "Tired", color: "bg-orange-500" },
  { value: "painful", label: "Painful", color: "bg-red-500" },
];

export default function WorkoutPlayer({ routine, exercises, onComplete, onClose }) {
  const [phase, setPhase] = useState("exercise"); // exercise | pain_check | rest | summary
  const [currentIdx, setCurrentIdx] = useState(0);
  const [restTime, setRestTime] = useState(30);
  const [elapsed, setElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [exerciseTimer, setExerciseTimer] = useState(null);
  const [painLevel, setPainLevel] = useState(0);
  const [exerciseLogs, setExerciseLogs] = useState([]);
  const [overallFeeling, setOverallFeeling] = useState("good");

  const mainTimerRef = useRef(null);
  const exerciseTimerRef = useRef(null);
  const restTimerRef = useRef(null);

  const currentExercise = exercises[currentIdx];
  const isLastExercise = currentIdx === exercises.length - 1;
  const progress = ((currentIdx) / exercises.length) * 100;

  // Main elapsed timer
  useEffect(() => {
    mainTimerRef.current = setInterval(() => {
      if (!isPaused) setElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(mainTimerRef.current);
  }, [isPaused]);

  // Exercise countdown timer (for timed exercises)
  useEffect(() => {
    if (phase !== "exercise") return;
    clearInterval(exerciseTimerRef.current);
    if (currentExercise?.duration_seconds) {
      setExerciseTimer(currentExercise.duration_seconds);
      exerciseTimerRef.current = setInterval(() => {
        if (!isPaused) {
          setExerciseTimer(prev => {
            if (prev <= 1) {
              clearInterval(exerciseTimerRef.current);
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    } else {
      setExerciseTimer(null);
    }
    return () => clearInterval(exerciseTimerRef.current);
  }, [currentIdx, phase]);

  // Rest timer
  useEffect(() => {
    if (phase !== "rest") return;
    clearInterval(restTimerRef.current);
    setRestTime(30);
    let t = 30;
    restTimerRef.current = setInterval(() => {
      t -= 1;
      setRestTime(t);
      if (t <= 0) {
        clearInterval(restTimerRef.current);
        advanceToNext();
      }
    }, 1000);
    return () => clearInterval(restTimerRef.current);
  }, [phase]);

  const advanceToNext = () => {
    if (isLastExercise) {
      setPhase("summary");
    } else {
      setCurrentIdx(prev => prev + 1);
      setPhase("exercise");
      setPainLevel(0);
    }
  };

  const handleDoneExercise = () => {
    // Log this exercise
    setExerciseLogs(prev => [...prev, {
      exercise_id: currentExercise.id,
      exercise_name: currentExercise.name,
      completed: true,
      pain_level: painLevel,
    }]);
    setPhase("pain_check");
  };

  const handlePainConfirmed = () => {
    if (isLastExercise) {
      setPhase("summary");
    } else {
      setPhase("rest");
    }
  };

  const handleSkipRest = () => {
    clearInterval(restTimerRef.current);
    advanceToNext();
  };

  const handleComplete = () => {
    clearInterval(mainTimerRef.current);
    const durationMinutes = Math.max(1, Math.round(elapsed / 60));
    onComplete({
      routine_id: routine.id,
      routine_name: routine.name,
      exercises_completed: exerciseLogs.length,
      duration_minutes: durationMinutes,
      completed_at: new Date().toISOString(),
      overall_feeling: overallFeeling,
      exercises_log: exerciseLogs,
    });
  };

  const formatTime = (s) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900 z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 flex-shrink-0">
        <div>
          <h2 className="text-white font-bold truncate max-w-[200px]">{routine.name}</h2>
          <p className="text-slate-400 text-xs mt-0.5">
            {phase === "rest" ? "Rest" : phase === "summary" ? "Complete!" : phase === "pain_check" ? "Pain Check" : `Exercise ${currentIdx + 1} of ${exercises.length}`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-sm font-mono flex items-center gap-1.5">
            <Clock className="w-4 h-4" />{formatTime(elapsed)}
          </span>
          <button onClick={onClose} className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-white/10 mx-5 rounded-full flex-shrink-0">
        <motion.div
          animate={{ width: `${progress}%` }}
          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 py-6 overflow-y-auto">
        <AnimatePresence mode="wait">

          {/* EXERCISE PHASE */}
          {phase === "exercise" && currentExercise && (
            <motion.div key={`ex-${currentIdx}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center max-w-md w-full">
              <div className="w-24 h-24 bg-emerald-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Dumbbell className="w-12 h-12 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{currentExercise.name}</h3>
              {currentExercise.target_areas?.length > 0 && (
                <p className="text-slate-400 text-sm mb-4">{currentExercise.target_areas.join(" · ")}</p>
              )}
              {currentExercise.description && (
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">{currentExercise.description}</p>
              )}
              <div className="flex gap-4 justify-center mb-8">
                {currentExercise.duration_seconds && (
                  <div className="bg-white/10 rounded-2xl px-6 py-4 text-center">
                    <p className="text-4xl font-bold text-emerald-400">
                      {exerciseTimer != null ? exerciseTimer : currentExercise.duration_seconds}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">seconds</p>
                  </div>
                )}
                {currentExercise.reps && (
                  <div className="bg-white/10 rounded-2xl px-6 py-4 text-center">
                    <p className="text-4xl font-bold text-white">{currentExercise.reps}</p>
                    <p className="text-xs text-slate-400 mt-1">reps</p>
                  </div>
                )}
                {currentExercise.sets && (
                  <div className="bg-white/10 rounded-2xl px-6 py-4 text-center">
                    <p className="text-4xl font-bold text-white">{currentExercise.sets}</p>
                    <p className="text-xs text-slate-400 mt-1">sets</p>
                  </div>
                )}
              </div>
              <Button onClick={handleDoneExercise} className="w-full max-w-xs py-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-base font-semibold">
                Done <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          )}

          {/* PAIN CHECK PHASE */}
          {phase === "pain_check" && (
            <motion.div key="pain" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center max-w-sm w-full">
              <div className="w-16 h-16 bg-rose-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Heart className="w-8 h-8 text-rose-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">How did that feel?</h3>
              <p className="text-slate-400 text-sm mb-6">Rate any pain during <span className="text-white font-medium">{currentExercise?.name}</span></p>
              <div className="grid grid-cols-3 gap-2 mb-6">
                {PAIN_LEVELS.map(p => (
                  <button key={p.value} onClick={() => setPainLevel(p.value)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${painLevel === p.value ? p.color + " border-2" : "border-white/10 bg-white/5 text-slate-400"}`}>
                    <p.icon className={`w-5 h-5 ${painLevel === p.value ? "" : "text-slate-400"}`} />
                    <span className="text-xs font-medium">{p.label}</span>
                    <span className="text-lg font-bold">{p.value}</span>
                  </button>
                ))}
              </div>
              {painLevel >= 4 && (
                <div className="bg-red-900/40 border border-red-500/30 rounded-xl p-3 mb-4 text-sm text-red-300">
                  ⚠️ High pain detected. Consider stopping or reducing intensity.
                </div>
              )}
              <Button onClick={handlePainConfirmed} className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold">
                {isLastExercise ? "Finish Workout" : "Continue →"}
              </Button>
            </motion.div>
          )}

          {/* REST PHASE */}
          {phase === "rest" && (
            <motion.div key="rest" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center">
              <p className="text-emerald-400 font-semibold uppercase tracking-widest text-sm mb-4">Rest</p>
              <div className="text-8xl font-bold text-white mb-2">{restTime}</div>
              <p className="text-slate-400 mb-2">seconds</p>
              <p className="text-slate-500 text-sm mb-8">Next: <span className="text-white">{exercises[currentIdx + 1]?.name}</span></p>
              <Button onClick={handleSkipRest} variant="outline" className="rounded-xl border-white/20 text-white hover:bg-white/10 bg-transparent">
                Skip Rest
              </Button>
            </motion.div>
          )}

          {/* SUMMARY PHASE */}
          {phase === "summary" && (
            <motion.div key="summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-sm w-full">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-3xl flex items-center justify-center mx-auto mb-5">
                <Check className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">Workout Complete!</h3>
              <p className="text-slate-400 text-sm mb-6">{formatTime(elapsed)} · {exercises.length} exercises</p>

              <div className="bg-white/5 rounded-2xl p-4 mb-6 text-left space-y-2">
                {exerciseLogs.map((log, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-slate-300">{log.exercise_name}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${log.pain_level === 0 ? "bg-emerald-900/50 text-emerald-400" : log.pain_level <= 2 ? "bg-green-900/50 text-green-400" : log.pain_level <= 3 ? "bg-amber-900/50 text-amber-400" : "bg-red-900/50 text-red-400"}`}>
                      Pain: {log.pain_level}/5
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-slate-300 text-sm font-medium mb-3">How do you feel overall?</p>
              <div className="flex gap-2 justify-center flex-wrap mb-6">
                {FEELINGS.map(f => (
                  <button key={f.value} onClick={() => setOverallFeeling(f.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border-2 ${overallFeeling === f.value ? `${f.color} text-white border-transparent` : "border-white/10 bg-white/5 text-slate-400"}`}>
                    {f.label}
                  </button>
                ))}
              </div>

              <Button onClick={handleComplete} className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-base font-semibold">
                <Check className="w-5 h-5 mr-2" />Save & Finish
              </Button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Disclaimer */}
      <div className="px-5 pb-2 flex-shrink-0">
        <p className="text-center text-[10px] text-slate-500">AthleteRx is a fitness companion, not a medical product. Stop immediately if you experience sharp or worsening pain and consult a healthcare professional.</p>
      </div>

      {/* Bottom controls (exercise phase only) */}
      {phase === "exercise" && (
        <div className="flex items-center justify-center gap-4 px-5 pb-8 flex-shrink-0">
          <button onClick={() => { if (currentIdx > 0) { setCurrentIdx(prev => prev - 1); setPhase("exercise"); setPainLevel(0); } }}
            disabled={currentIdx === 0}
            className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/20">
            <SkipBack className="w-5 h-5" />
          </button>
          <button onClick={() => setIsPaused(v => !v)}
            className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 text-sm font-bold">
            {isPaused ? "▶" : "⏸"}
          </button>
          <button onClick={handleDoneExercise}
            className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20">
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
