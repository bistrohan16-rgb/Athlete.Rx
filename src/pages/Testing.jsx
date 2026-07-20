import { useState } from "react";
import { entities, ai } from "@/api/supabaseClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { FlaskConical, Plus, Trash2, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import TestEntryForm from "@/components/testing/TestEntryForm";
import TestProgressCharts from "@/components/testing/TestProgressCharts";
import TestBenchmarks from "@/components/testing/TestBenchmarks";

const TEST_LABELS = {
  mile_time_seconds: "🏃 1 Mile", sprint_100m_seconds: "⚡ 100m", broad_jump_cm: "🦘 Broad Jump",
  vertical_jump_cm: "📏 Vertical", bronco_time_seconds: "🔄 Bronco", beep_test_level: "🔊 Beep Test",
  pushups: "💪 Push-ups", situps: "🧘 Sit-ups", flexibility_cm: "🤸 Flexibility",
};

function formatValue(key, val) {
  if (key.includes("time") || key.includes("seconds")) {
    if (val >= 60) return `${Math.floor(val / 60)}:${(val % 60).toString().padStart(2, "0")}`;
    return `${val}s`;
  }
  if (key === "beep_test_level") return `Lvl ${val}`;
  if (key.includes("cm")) return `${val}cm`;
  return `${val}`;
}

export default function Testing() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState("history");

  const { data: tests = [], isLoading } = useQuery({
    queryKey: ["athleteTests"],
    queryFn: () => entities.AthleteTest.list("-test_date", 50),
  });

  const { data: profiles = [] } = useQuery({
    queryKey: ["athleteProfile"],
    queryFn: () => entities.AthleteProfile.list(),
  });
  const profile = profiles[0] || null;

  const createMutation = useMutation({
    mutationFn: (data) => entities.AthleteTest.create(data),
    onSuccess: () => { queryClient.invalidateQueries(["athleteTests"]); setShowForm(false); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => entities.AthleteTest.delete(id),
    onSuccess: () => queryClient.invalidateQueries(["athleteTests"]),
  });

  const sortedTests = [...tests].sort((a, b) => new Date(b.test_date) - new Date(a.test_date));

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-500 px-5 pt-8 pb-12 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-2"><FlaskConical className="w-5 h-5 text-indigo-200" /><span className="text-indigo-200 text-xs font-semibold uppercase tracking-widest">Performance Testing</span></div>
          <h1 className="text-3xl font-bold text-white">Testing Tracker</h1>
          <p className="text-indigo-200 text-sm mt-1">Log monthly tests, track progress and get AI benchmarking.</p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-4 -mt-6 pb-12 space-y-5">
        <div className="flex justify-end">
          <Button onClick={() => setShowForm(v => !v)} className="bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm text-white">
            <Plus className="w-4 h-4 mr-2" />{showForm ? "Cancel" : "Log New Test"}
          </Button>
        </div>
        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <h3 className="font-semibold text-slate-900 mb-4">New Test Session</h3>
                <TestEntryForm onSubmit={d => createMutation.mutate(d)} isLoading={createMutation.isPending} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {tests.length === 0 && !isLoading && (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center shadow-sm">
            <FlaskConical className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="font-semibold text-slate-700 mb-1">No test results yet</p>
            <p className="text-sm text-slate-400 mb-4">Log your first test session to start tracking performance.</p>
            <Button onClick={() => setShowForm(true)} className="bg-indigo-600 hover:bg-indigo-700 rounded-xl"><Plus className="w-4 h-4 mr-2" />Log First Test</Button>
          </div>
        )}
        {tests.length > 0 && (
          <>
            <div className="flex gap-2 bg-white border border-slate-100 rounded-2xl p-1.5 shadow-sm">
              {[{ id: "history", label: "History" }, { id: "charts", label: "Progress Charts" }, { id: "analysis", label: "AI Analysis" }].map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? "bg-indigo-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}>
                  {tab.label}
                </button>
              ))}
            </div>
            {activeTab === "history" && (
              <div className="space-y-3">
                {sortedTests.map((test, i) => {
                  const keys = Object.keys(TEST_LABELS).filter(k => test[k] != null);
                  return (
                    <motion.div key={test.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold text-slate-900">{format(new Date(test.test_date), "d MMMM yyyy")}</p>
                          <p className="text-xs text-slate-400">{keys.length} tests recorded</p>
                        </div>
                        <button onClick={() => window.confirm("Delete this test?") && deleteMutation.mutate(test.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-500 hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {keys.map(k => (
                          <span key={k} className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                            {TEST_LABELS[k]}: <strong>{formatValue(k, test[k])}</strong>
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
            {activeTab === "charts" && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex items-center gap-2 mb-5"><BarChart3 className="w-5 h-5 text-indigo-600" /><h3 className="font-semibold text-slate-900">Progress Over Time</h3></div>
                <TestProgressCharts tests={tests} />
              </div>
            )}
            {activeTab === "analysis" && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <TestBenchmarks tests={tests} profile={profile} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
