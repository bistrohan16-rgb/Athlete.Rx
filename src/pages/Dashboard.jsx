import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { entities, ai } from "@/api/supabaseClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, Activity, Target, TrendingUp, Clock, Plus, ChevronRight, Sparkles, Loader2, Crown, Users, MessageCircle, Apple, BookOpen, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";
import { useSubscription } from "@/hooks/useSubscription";
import StatsCard from "@/components/dashboard/StatsCard";
import RoutineCard from "@/components/dashboard/RoutineCard";
import ProgressRing from "@/components/dashboard/ProgressRing";
import BodyMap from "@/components/dashboard/BodyMap";
import ProfileSetupForm from "@/components/profile/ProfileSetupForm";
import WorkoutPlayer from "@/components/workout/WorkoutPlayer";

function CoachHomeDashboard({ user }) {
  const navigate = useNavigate();
  const { data: connections = [] } = useQuery({ queryKey: ["coachConnections"], queryFn: () => entities.CoachConnection.filter({ coach_id: user?.id }), enabled: !!user?.id });
  const activeAthletes = connections.filter(c => c.status === "active");
  const pendingAthletes = connections.filter(c => c.status === "pending");
  const quickLinks = [
    { label: "Manage Athletes", icon: Users, path: "CoachDashboard", color: "bg-violet-500", desc: "View & invite athletes" },
    { label: "AI Coach Tool", icon: MessageCircle, path: "AICoach", color: "bg-emerald-500", desc: "Get coaching insights" },
    { label: "Routines Library", icon: BookOpen, path: "Routines", color: "bg-blue-500", desc: "Browse & assign routines" },
    { label: "Performance Testing", icon: FlaskConical, path: "Testing", color: "bg-indigo-500", desc: "Log & track test results" },
  ];
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-violet-600 to-violet-500 px-5 pt-8 pb-12 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-1"><div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"><Crown className="w-5 h-5 text-white" /></div><span className="text-violet-200 text-sm font-semibold uppercase tracking-widest">Coach Dashboard</span></div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mt-3">Welcome back{user?.full_name ? `, ${user.full_name.split(" ")[0]}` : ""}!</h1>
          <p className="text-violet-200 mt-1 text-sm">Here's an overview of your coaching activity.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 -mt-6 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[{ icon: Users, label: "Active Athletes", value: activeAthletes.length, color: "text-violet-600", bg: "bg-violet-50" }, { icon: Clock, label: "Pending Invites", value: pendingAthletes.length, color: "text-amber-600", bg: "bg-amber-50" }, { icon: TrendingUp, label: "Total Connected", value: connections.length, color: "text-emerald-600", bg: "bg-emerald-50" }, { icon: Crown, label: "Plan", value: "Coach", color: "text-blue-600", bg: "bg-blue-50" }].map(({ icon: Icon, label, value, color, bg }) => (
            <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex flex-col items-center text-center">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-2`}><Icon className={`w-5 h-5 ${color}`} /></div>
              <p className="text-2xl font-bold text-slate-900">{value}</p><p className="text-xs text-slate-400 mt-0.5">{label}</p>
            </motion.div>
          ))}
        </div>
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickLinks.map(({ label, icon: Icon, path, color, desc }) => (
              <Link key={path} to={createPageUrl(path)}>
                <motion.div whileHover={{ scale: 1.02 }} className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer">
                  <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-3`}><Icon className="w-5 h-5 text-white" /></div>
                  <p className="font-semibold text-slate-900 text-sm">{label}</p><p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Your Athletes</h2>
            <Link to={createPageUrl("CoachDashboard")}><Button variant="ghost" size="sm" className="text-violet-600 text-xs">Manage All <ChevronRight className="w-4 h-4 ml-1" /></Button></Link>
          </div>
          {activeAthletes.length === 0 ? (
            <div className="text-center py-8"><Users className="w-10 h-10 text-slate-200 mx-auto mb-3" /><p className="text-slate-500 text-sm mb-3">No athletes connected yet</p><Button onClick={() => navigate(createPageUrl("CoachDashboard"))} className="bg-violet-600 hover:bg-violet-700 rounded-xl text-sm">Invite Your First Athlete</Button></div>
          ) : (
            <div className="space-y-3">
              {activeAthletes.slice(0,5).map(conn => (
                <div key={conn.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                  <div className="w-9 h-9 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0"><span className="text-violet-700 font-bold text-sm">{(conn.athlete_name || conn.athlete_email)[0].toUpperCase()}</span></div>
                  <div className="flex-1 min-w-0"><p className="font-medium text-slate-900 text-sm truncate">{conn.athlete_name || conn.athlete_email}</p><p className="text-xs text-slate-400 truncate">{conn.athlete_email}</p></div>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Active</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isCoach, user } = useSubscription();
  const [showPlayer, setShowPlayer] = useState(false);
  const [activeRoutine, setActiveRoutine] = useState(null);
  const [activeExercises, setActiveExercises] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const { data: profile, isLoading: profileLoading } = useQuery({ queryKey: ['athleteProfile'], queryFn: async () => { const profiles = await entities.AthleteProfile.list(); return profiles[0] || null; } });
  const { data: routines = [], isLoading: routinesLoading } = useQuery({ queryKey: ['routines'], queryFn: () => entities.Routine.list(), enabled: !!profile });
  const { data: exercises = [] } = useQuery({ queryKey: ['exercises'], queryFn: () => entities.Exercise.list(), enabled: !!profile });
  const { data: workoutLogs = [] } = useQuery({ queryKey: ['workoutLogs'], queryFn: () => entities.WorkoutLog.list('-completed_at', 30), enabled: !!profile });

  const createProfileMutation = useMutation({ mutationFn: (data) => entities.AthleteProfile.create(data), onSuccess: () => queryClient.invalidateQueries(['athleteProfile']) });
  const createLogMutation = useMutation({ mutationFn: (data) => entities.WorkoutLog.create(data), onSuccess: () => { queryClient.invalidateQueries(['workoutLogs']); setShowPlayer(false); setActiveRoutine(null); } });

  const handleProfileComplete = async (data) => {
    await createProfileMutation.mutateAsync({ sport: data.sport, age: data.age, height_cm: data.height_cm || null, weight_kg: data.weight_kg || null, experience_level: data.experience_level, training_days_per_week: data.training_days_per_week, current_concerns: data.current_concerns || [], goals: data.goals || [], injury_history: data.injury_history || [], mode: data.mode, injured_area: data.injured_area || null, injury_severity: data.injury_severity || null, injury_description: data.injury_description || null });
    generatePersonalizedContent(data);
  };

  const generatePersonalizedContent = async (profileData) => {
    setIsGenerating(true);
    const isInjuryMode = profileData.mode === "injury";
    
    const context = isInjuryMode
      ? `Injured area: ${profileData.injured_area || "unknown"}, Severity: ${profileData.injury_severity || "moderate"}, ${profileData.injury_description ? "Details: " + profileData.injury_description : ""}`
      : `Concerns: ${profileData.current_concerns?.join(", ") || "general prevention"}, Goals: ${profileData.goals?.join(", ") || "stay fit"}`;

    try {
      // Single AI call that returns exercises AND routines together
      const result = await ai.invoke({
        prompt: isInjuryMode
          ? `You are a physiotherapist. Create a rehabilitation programme for a ${profileData.age}-year-old ${profileData.sport} athlete (${profileData.experience_level} level). ${context}.

Return a JSON object with:
- "exercises": array of exactly 20 exercises. Each exercise must be safe WITH this injury. Include stretches, gentle strengthening around the injury, mobility work, and recovery exercises.
- "routines": array of exactly 5 routines. Each routine has a name, description, type (one of: rehab, recovery, prehab, warmup, cooldown), difficulty (easy/medium/hard), estimated_duration_minutes (number), and exercises_data (array of exercise objects copied directly from the exercises list that belong in this routine - include 4-8 exercises per routine).

Make exercises specific to ${profileData.sport} and this injury. Include detailed how-to descriptions.`
          : `You are a sports physiotherapist. Create an injury prevention programme for a ${profileData.age}-year-old ${profileData.sport} athlete (${profileData.experience_level} level, ${profileData.training_days_per_week || 4} days/week). ${context}.

Return a JSON object with:
- "exercises": array of exactly 20 exercises specific to ${profileData.sport}. Mix of: dynamic stretches, strength exercises, mobility drills, activation exercises, and foam rolling. 
- "routines": array of exactly 5 routines. Each routine has a name, description, type (one of: prehab, warmup, cooldown, recovery, rehab), difficulty (easy/medium/hard), estimated_duration_minutes (number), and exercises_data (array of exercise objects copied directly from the exercises list that belong in this routine - include 4-8 exercises per routine).

Make everything specific to ${profileData.sport}. Include detailed coaching cues in descriptions.`,
        response_json_schema: {
          type: "object",
          properties: {
            exercises: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  description: { type: "string" },
                  type: { type: "string" },
                  target_areas: { type: "array", items: { type: "string" } },
                  difficulty: { type: "string" },
                  duration_seconds: { type: "number" },
                  reps: { type: "number" },
                  sets: { type: "number" }
                }
              }
            },
            routines: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  description: { type: "string" },
                  type: { type: "string" },
                  difficulty: { type: "string" },
                  estimated_duration_minutes: { type: "number" },
                  exercises_data: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        description: { type: "string" },
                        type: { type: "string" },
                        target_areas: { type: "array", items: { type: "string" } },
                        difficulty: { type: "string" },
                        duration_seconds: { type: "number" },
                        reps: { type: "number" },
                        sets: { type: "number" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      });

      if (!result || !result.exercises || !result.routines) {
        throw new Error("AI did not return expected data");
      }

      // Save exercises to DB
      const createdExercises = await Promise.all(
        result.exercises.map(ex => entities.Exercise.create({ ...ex, sports: [profileData.sport] }))
      );

      // Save routines to DB - embed full exercise data so WorkoutPlayer always works
      await Promise.all(
        result.routines.map(routine => {
          // exercises_data is the full exercise objects embedded in each routine
          const routineExercises = (routine.exercises_data || []).map((ex, order) => {
            // Try to find matching created exercise by name
            const match = createdExercises.find(ce => ce.name === ex.name);
            return {
              exercise_id: match?.id || null,
              order,
              // Embed full exercise data directly so WorkoutPlayer doesn't need a DB lookup
              name: ex.name,
              description: ex.description,
              type: ex.type,
              target_areas: ex.target_areas || [],
              difficulty: ex.difficulty,
              duration_seconds: ex.duration_seconds || null,
              reps: ex.reps || null,
              sets: ex.sets || null,
            };
          });
          return entities.Routine.create({
            name: routine.name,
            description: routine.description,
            type: routine.type,
            sport: profileData.sport,
            difficulty: routine.difficulty,
            estimated_duration_minutes: routine.estimated_duration_minutes,
            exercises: routineExercises,
            focus_areas: profileData.current_concerns || [],
          });
        })
      );

      queryClient.invalidateQueries(['routines']);
      queryClient.invalidateQueries(['exercises']);
    } catch (error) {
      console.error("Error generating content:", error);
      alert("There was an error generating your programme. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const startRoutine = (routine) => {
    // Use embedded exercise data directly from routine
    const routineExercises = (routine.exercises || []).map(re => ({
      id: re.exercise_id || re.name,
      name: re.name,
      description: re.description,
      type: re.type,
      target_areas: re.target_areas || [],
      difficulty: re.difficulty,
      duration_seconds: re.duration_seconds || null,
      reps: re.reps || null,
      sets: re.sets || null,
    })).filter(ex => ex.name);
    const fallback = exercises.slice(0, 5);
    setActiveExercises(routineExercises.length > 0 ? routineExercises : fallback);
    setActiveRoutine(routine);
    setShowPlayer(true);
  };

  const handleWorkoutComplete = async (logData) => { await createLogMutation.mutateAsync({ ...logData, athlete_email: user?.email || null }); };

  const thisWeekLogs = workoutLogs.filter(log => { const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7); return new Date(log.completed_at) >= weekAgo; });
  const totalMinutes = thisWeekLogs.reduce((sum, log) => sum + (log.duration_minutes || 15), 0);
  const weeklyGoal = (profile?.training_days_per_week || 3) * 20;
  const weeklyProgress = weeklyGoal > 0 ? Math.min(Math.round((totalMinutes / weeklyGoal) * 100), 100) : 0;

  if (profileLoading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>;
  if (isCoach) return <CoachHomeDashboard user={user} />;

  if (!profile) return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6"><Activity className="w-8 h-8 text-emerald-600" /></motion.div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome to AthleteRx</h1>
          <p className="text-slate-500 mt-2">Your personalized prehab & injury prevention companion</p>
        </div>
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8"><ProfileSetupForm onComplete={handleProfileComplete} /></div>
      </div>
    </div>
  );

  if (isGenerating) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6"><Sparkles className="w-8 h-8 text-emerald-600" /></motion.div>
      <h2 className="text-xl font-bold text-slate-900 mb-2">Creating Your Personalised Plan</h2>
      <p className="text-slate-500 text-center max-w-md">Generating exercises and routines tailored for your sport, body, and goals...</p>
    </div>
  );

  const sportLabels = { running: "Running", basketball: "Basketball", football: "Football", tennis: "Tennis", swimming: "Swimming", cycling: "Cycling", weightlifting: "Weightlifting", crossfit: "CrossFit", baseball: "Baseball", volleyball: "Volleyball", rugby: "Rugby", golf: "Golf", martial_arts: "Martial Arts", gymnastics: "Gymnastics", other: "Other" };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="md:hidden bg-gradient-to-br from-emerald-600 to-emerald-500 px-5 pt-6 pb-10">
        <div className="flex items-center justify-between mb-1">
          <div><p className="text-emerald-100 text-xs font-medium uppercase tracking-widest mb-0.5">Welcome back</p><h1 className="text-2xl font-bold text-white">Your Dashboard</h1><p className="text-emerald-100 text-sm mt-0.5 capitalize">{sportLabels[profile.sport]} · {profile.experience_level}</p></div>
          <button onClick={() => navigate(createPageUrl("Exercises"))} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"><Plus className="w-5 h-5 text-white" /></button>
        </div>
      </div>
      <div className="hidden md:block bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div><p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest mb-1">Welcome back</p><h1 className="text-3xl font-bold text-slate-900">Your Dashboard</h1><p className="text-slate-400 text-sm mt-1.5 capitalize">{sportLabels[profile.sport]} · {profile.experience_level}</p></div>
            <Button onClick={() => navigate(createPageUrl("Exercises"))} variant="outline" className="rounded-xl px-5 h-10"><Plus className="w-4 h-4 mr-2" />Browse Exercises</Button>
          </div>
        </div>
      </div>
      <div className="md:hidden -mt-6 px-4 mb-5">
        <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {[{ icon: Calendar, label: "Sessions", value: thisWeekLogs.length, sub: "this week", text: "text-emerald-600" }, { icon: Clock, label: "Minutes", value: `${totalMinutes}`, sub: "this week", text: "text-blue-600" }, { icon: Target, label: "Streak", value: workoutLogs.length > 0 ? Math.min(thisWeekLogs.length, 7) : 0, sub: "days", text: "text-amber-600" }, { icon: TrendingUp, label: "Total", value: workoutLogs.length, sub: "sessions", text: "text-rose-600" }].map(({ icon: Icon, label, value, sub, text }) => (
            <div key={label} className="bg-white rounded-2xl shadow-sm border border-slate-100 px-4 py-3 flex flex-col items-center min-w-[88px] flex-shrink-0">
              <Icon className={`w-4 h-4 ${text} mb-1`} /><span className="text-xl font-bold text-slate-900 leading-none">{value}</span><span className="text-[10px] text-slate-400 mt-0.5 text-center leading-tight">{label}<br/>{sub}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 md:py-8">
        <div className="hidden md:grid grid-cols-4 gap-4 mb-8">
          <StatsCard icon={Calendar} label="This Week" value={thisWeekLogs.length} subtitle="sessions completed" color="emerald" />
          <StatsCard icon={Clock} label="Total Time" value={`${totalMinutes}m`} subtitle="this week" color="blue" />
          <StatsCard icon={Target} label="Streak" value={workoutLogs.length > 0 ? Math.min(thisWeekLogs.length, 7) : 0} subtitle="days" color="amber" />
          <StatsCard icon={TrendingUp} label="All Time" value={workoutLogs.length} subtitle="total sessions" color="rose" />
        </div>
        <div className="md:hidden mb-5">
          <div className="bg-slate-900 rounded-2xl p-4 flex items-center justify-between">
            <div><p className="text-white font-semibold text-sm">Quick session?</p><p className="text-slate-400 text-xs mt-0.5">Start a prehab routine now</p></div>
            <Button onClick={() => { const r = routines.find(r => r.type === "warmup" || r.type === "prehab"); if (r) startRoutine(r); }} disabled={routines.length === 0} size="sm" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs px-4">Start <ChevronRight className="w-3.5 h-3.5 ml-1" /></Button>
          </div>
        </div>
        <div className="md:hidden flex gap-3 mb-5">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 flex flex-col items-center flex-1 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 mb-2">Weekly Goal</p><ProgressRing progress={weeklyProgress} size={80} /><p className="text-xs text-slate-400 mt-2 text-center">{totalMinutes}/{weeklyGoal} min</p>
          </div>
          {profile.current_concerns?.length > 0 && (
            <div className="bg-white rounded-2xl p-4 border border-slate-100 flex-1 shadow-sm">
              <p className="text-xs font-semibold text-slate-500 mb-2">Focus Areas</p>
              <div className="flex flex-wrap gap-1.5">{profile.current_concerns.slice(0,4).map(concern => <span key={concern} className="px-2 py-1 bg-amber-50 text-amber-700 rounded-lg text-[10px] font-medium leading-tight">{concern}</span>)}</div>
            </div>
          )}
        </div>
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base md:text-lg font-semibold text-slate-900">Your Routines</h2>
              <Button variant="ghost" size="sm" onClick={() => navigate(createPageUrl("Routines"))} className="text-slate-500 text-xs">See all <ChevronRight className="w-4 h-4 ml-1" /></Button>
            </div>
            {routinesLoading ? <div className="flex items-center justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-slate-400" /></div>
            : routines.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
                <Activity className="w-12 h-12 text-slate-300 mx-auto mb-4" /><p className="text-slate-500">No routines yet. Let's create some!</p>
                <Button onClick={() => generatePersonalizedContent(profile)} className="mt-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl"><Sparkles className="w-4 h-4 mr-2" />Generate Routines</Button>
              </div>
            ) : <div className="space-y-3">{routines.slice(0,4).map((routine, i) => <RoutineCard key={routine.id} routine={routine} onStart={startRoutine} index={i} />)}</div>}
          </div>
          <div className="hidden md:flex flex-col space-y-6">
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
              <h3 className="font-semibold mb-2">Need a quick session?</h3><p className="text-emerald-100 text-sm mb-4">Start a 10-minute prehab routine before your workout.</p>
              <Button onClick={() => { const r = routines.find(r => r.type === "warmup" || r.type === "prehab"); if (r) startRoutine(r); }} disabled={routines.length === 0} size="sm" className="bg-white text-emerald-600 hover:bg-emerald-50 rounded-xl w-full">Quick Start <ChevronRight className="w-4 h-4 ml-2" /></Button>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-100">
              <h3 className="font-semibold text-slate-900 mb-4">Weekly Progress</h3>
              <div className="flex justify-center"><ProgressRing progress={weeklyProgress} size={100} /></div>
              <p className="text-center text-sm text-slate-500 mt-4">{totalMinutes} of {weeklyGoal} min goal</p>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <Link to={createPageUrl("Testing")}><div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-2xl p-5 flex items-center justify-between hover:opacity-95 transition"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0"><FlaskConical className="w-5 h-5 text-white" /></div><div><p className="font-semibold text-white">Performance Testing Tracker</p><p className="text-indigo-200 text-sm">Log monthly tests — miles, sprints, jumps, broncos & more.</p></div></div><ChevronRight className="w-5 h-5 text-white/70 flex-shrink-0 hidden sm:block" /></div></Link>
      </div>
      <div className="max-w-6xl mx-auto px-4 pb-10 mt-8">
        <div className="mb-4"><h2 className="text-lg font-semibold text-slate-900">Injury Reference Guide</h2><p className="text-sm text-slate-400 mt-0.5">Explore every region of the body</p></div>
        <BodyMap />
      </div>
      {showPlayer && activeRoutine && <WorkoutPlayer routine={activeRoutine} exercises={activeExercises} onComplete={handleWorkoutComplete} onClose={() => { setShowPlayer(false); setActiveRoutine(null); }} />}
    </div>
  );
}
