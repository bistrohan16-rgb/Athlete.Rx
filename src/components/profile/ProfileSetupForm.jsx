import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity, Shield, Loader2, ChevronRight, AlertTriangle } from "lucide-react";

const SPORTS = ["running","basketball","football","tennis","swimming","cycling","weightlifting","crossfit","baseball","volleyball","rugby","golf","martial_arts","gymnastics","other"];
const SPORT_LABELS = { running:"Running", basketball:"Basketball", football:"Football", tennis:"Tennis", swimming:"Swimming", cycling:"Cycling", weightlifting:"Weightlifting", crossfit:"CrossFit", baseball:"Baseball", volleyball:"Volleyball", rugby:"Rugby", golf:"Golf", martial_arts:"Martial Arts", gymnastics:"Gymnastics", other:"Other" };
const CONCERNS = ["Knee pain","Lower back pain","Shoulder tightness","Hip tightness","Ankle instability","Muscle soreness","Hamstring tightness","Poor flexibility","Balance issues","Wrist/elbow discomfort"];
const GOALS = ["Prevent injuries","Recover from injury","Improve flexibility","Build strength","Reduce chronic pain","Improve mobility","Enhance performance","Improve recovery speed"];
const POSITIONS = { football:["Goalkeeper","Defender","Midfielder","Forward"], basketball:["Point Guard","Shooting Guard","Small Forward","Power Forward","Centre"], rugby:["Prop","Hooker","Lock","Flanker","Number 8","Scrum-half","Fly-half","Winger","Centre","Fullback"], baseball:["Pitcher","Catcher","First Base","Second Base","Third Base","Shortstop","Left Field","Centre Field","Right Field"] };
const INJURY_AREAS = ["Neck","Shoulder (Left)","Shoulder (Right)","Elbow (Left)","Elbow (Right)","Wrist","Upper Back","Lower Back","Hip (Left)","Hip (Right)","Knee (Left)","Knee (Right)","Ankle (Left)","Ankle (Right)","Foot","Hamstring","Calf","Other"];

const Disclaimer = () => (
  <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
    <div className="flex items-start gap-2">
      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
      <p className="text-xs text-amber-800 leading-relaxed">
        <strong>Medical Disclaimer:</strong> AthleteRx is a fitness companion app and is <strong>not a medical product</strong>. Programmes generated are for general fitness and injury prevention only. AthleteRx is <strong>not a replacement for physiotherapy, medical diagnosis, or professional healthcare advice</strong>. Results are not guaranteed. If you have a serious injury or health concern, consult a qualified healthcare professional before starting. By continuing, you accept full responsibility for your health decisions.
      </p>
    </div>
  </div>
);

export default function ProfileSetupForm({ onComplete }) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    mode: "prehab", sport: "", age: "", experience_level: "",
    training_days_per_week: 4, height_cm: "", weight_kg: "", position: "",
    injured_area: "", injury_severity: "", injury_description: "",
    return_to_sport_date: "", current_concerns: [], goals: [], injury_history: []
  });

  const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));
  const toggleArray = (field, item) => setFormData(prev => ({
    ...prev,
    [field]: prev[field].includes(item) ? prev[field].filter(i => i !== item) : [...prev[field], item]
  }));

  const handleSubmit = async () => {
    setIsLoading(true);
    await onComplete(formData);
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">

      {/* STEP 1: Mode selection */}
      {step === 1 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to AthleteRx!</h2>
            <p className="text-slate-500">Your personalised prehab and rehab companion</p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[
              { mode: "prehab", icon: Shield, title: "Injury Prevention", desc: "I want to prevent injuries and stay healthy for my sport.", color: "emerald" },
              { mode: "injury", icon: Activity, title: "Injury Recovery", desc: "I have a current injury and need a safe rehab programme.", color: "blue" }
            ].map(({ mode, icon: Icon, title, desc, color }) => (
              <button key={mode} onClick={() => { updateField("mode", mode); setStep(2); }}
                className={`w-full p-5 rounded-2xl border-2 text-left transition-all hover:shadow-md ${formData.mode === mode ? `border-${color}-400 bg-${color}-50` : "border-slate-200 hover:border-slate-300"}`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 bg-${color}-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 text-${color}-600`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{title}</h3>
                    <p className="text-sm text-slate-500">{desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <Disclaimer />
        </motion.div>
      )}

      {/* STEP 2: Sport & basics */}
      {step === 2 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">Tell us about you</h2>
            <p className="text-slate-500 text-sm">Help us personalise your programme</p>
          </div>
          <div>
            <Label className="text-slate-700 font-medium mb-2 block">What sport do you play?</Label>
            <Select value={formData.sport} onValueChange={v => updateField("sport", v)}>
              <SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select your sport..." /></SelectTrigger>
              <SelectContent>{SPORTS.map(s => <SelectItem key={s} value={s}>{SPORT_LABELS[s]}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          {POSITIONS[formData.sport] && (
            <div>
              <Label className="text-slate-700 font-medium mb-2 block">Position</Label>
              <Select value={formData.position} onValueChange={v => updateField("position", v)}>
                <SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Select position..." /></SelectTrigger>
                <SelectContent>{POSITIONS[formData.sport].map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-slate-700 font-medium mb-2 block">Age</Label>
              <Input type="number" value={formData.age} onChange={e => updateField("age", parseInt(e.target.value) || "")} placeholder="e.g. 22" className="h-12 rounded-xl" />
            </div>
            <div>
              <Label className="text-slate-700 font-medium mb-2 block">Experience Level</Label>
              <Select value={formData.experience_level} onValueChange={v => updateField("experience_level", v)}>
                <SelectTrigger className="h-12 rounded-xl"><SelectValue placeholder="Level..." /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="professional">Professional</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label className="text-slate-700 font-medium mb-2 block">Training Days/Week</Label>
              <Input type="number" min={1} max={7} value={formData.training_days_per_week} onChange={e => updateField("training_days_per_week", parseInt(e.target.value) || 3)} className="h-12 rounded-xl" />
            </div>
            <div>
              <Label className="text-slate-700 font-medium mb-2 block">Height (cm)</Label>
              <Input type="number" value={formData.height_cm} onChange={e => updateField("height_cm", parseInt(e.target.value) || "")} placeholder="175" className="h-12 rounded-xl" />
            </div>
            <div>
              <Label className="text-slate-700 font-medium mb-2 block">Weight (kg)</Label>
              <Input type="number" value={formData.weight_kg} onChange={e => updateField("weight_kg", parseInt(e.target.value) || "")} placeholder="70" className="h-12 rounded-xl" />
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)} className="rounded-xl">Back</Button>
            <Button onClick={() => setStep(formData.mode === "injury" ? 3 : 4)} disabled={!formData.sport || !formData.age || !formData.experience_level} className="flex-1 bg-slate-900 hover:bg-slate-800 rounded-xl">
              Continue <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* STEP 3: Injury details */}
      {step === 3 && formData.mode === "injury" && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">Tell us about your injury</h2>
            <p className="text-slate-500 text-sm">This helps us create a safe programme</p>
          </div>
          <div>
            <Label className="text-slate-700 font-medium mb-2 block">Where is the injury?</Label>
            <div className="grid grid-cols-2 gap-2">
              {INJURY_AREAS.map(area => (
                <button key={area} onClick={() => updateField("injured_area", area)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all border ${formData.injured_area === area ? "bg-blue-500 text-white border-blue-500" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300"}`}>
                  {area}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label className="text-slate-700 font-medium mb-2 block">Severity</Label>
            <div className="flex gap-3">
              {[{ v: "mild", label: "Mild", desc: "Minor pain, can train" }, { v: "moderate", label: "Moderate", desc: "Limits training" }, { v: "severe", label: "Severe", desc: "Cannot train normally" }].map(({ v, label, desc }) => (
                <button key={v} onClick={() => updateField("injury_severity", v)}
                  className={`flex-1 p-3 rounded-xl border-2 text-center transition-all ${formData.injury_severity === v ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:border-slate-300"}`}>
                  <p className="font-semibold text-sm text-slate-900">{label}</p>
                  <p className="text-[10px] text-slate-400">{desc}</p>
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label className="text-slate-700 font-medium mb-2 block">Brief description (optional)</Label>
            <Input value={formData.injury_description} onChange={e => updateField("injury_description", e.target.value)} placeholder="e.g. ACL sprain from pivoting during match" className="h-12 rounded-xl" />
          </div>
          <div>
            <Label className="text-slate-700 font-medium mb-2 block">Target return to sport date (optional)</Label>
            <Input type="date" value={formData.return_to_sport_date} onChange={e => updateField("return_to_sport_date", e.target.value)} className="h-12 rounded-xl max-w-xs" />
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(2)} className="rounded-xl">Back</Button>
            <Button onClick={() => setStep(4)} disabled={!formData.injured_area || !formData.injury_severity} className="flex-1 bg-slate-900 hover:bg-slate-800 rounded-xl">
              Continue <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      )}

      {/* STEP 4: Goals & concerns + disclaimer */}
      {step === 4 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-1">{formData.mode === "injury" ? "Recovery goals" : "Your goals & concerns"}</h2>
            <p className="text-slate-500 text-sm">Select all that apply</p>
          </div>
          {formData.mode === "prehab" && (
            <div>
              <Label className="text-slate-700 font-medium mb-3 block">Areas of concern</Label>
              <div className="flex flex-wrap gap-2">
                {CONCERNS.map(c => (
                  <button key={c} onClick={() => toggleArray("current_concerns", c)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all border ${formData.current_concerns.includes(c) ? "bg-amber-100 text-amber-700 border-amber-300" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-amber-300"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <Label className="text-slate-700 font-medium mb-3 block">Goals</Label>
            <div className="flex flex-wrap gap-2">
              {GOALS.map(g => (
                <button key={g} onClick={() => toggleArray("goals", g)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all border ${formData.goals.includes(g) ? "bg-emerald-100 text-emerald-700 border-emerald-300" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300"}`}>
                  {g}
                </button>
              ))}
            </div>
          </div>
          <Disclaimer />
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(formData.mode === "injury" ? 3 : 2)} className="rounded-xl">Back</Button>
            <Button onClick={handleSubmit} disabled={isLoading || formData.goals.length === 0} className="flex-1 bg-emerald-600 hover:bg-emerald-700 rounded-xl py-3">
              {isLoading ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" />Creating your programme…</> : "Generate My Programme 🚀"}
            </Button>
          </div>
        </motion.div>
      )}

    </div>
  );
}
