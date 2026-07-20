import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BODY_REGIONS = [
  { id: "neck", label: "Neck", info: "Cervical spine injuries common in contact sports. Maintain neck mobility with regular rotation exercises.", color: "#8b5cf6" },
  { id: "shoulders", label: "Shoulders", info: "Rotator cuff strains and impingement are common. Focus on shoulder stability and external rotation exercises.", color: "#3b82f6" },
  { id: "upper_back", label: "Upper Back", info: "Poor posture and overuse can cause upper back pain. Thoracic mobility and scapular strengthening are key.", color: "#6366f1" },
  { id: "lower_back", label: "Lower Back", info: "One of the most common injury sites in athletes. Core strengthening and hip mobility are critical.", color: "#ec4899" },
  { id: "hips", label: "Hips", info: "Hip flexor tightness and hip impingement are frequent in runners and cyclists. Hip mobility is essential.", color: "#f59e0b" },
  { id: "knees", label: "Knees", info: "Runner's knee, ACL injuries, and patellar tendonitis are common. Quad and hamstring balance is key.", color: "#ef4444" },
  { id: "ankles", label: "Ankles", info: "Ankle sprains are among the most common sports injuries. Proprioception and ankle stability exercises help.", color: "#10b981" },
  { id: "core", label: "Core", info: "A strong core protects the spine and improves performance. Include all planes of movement in your training.", color: "#14b8a6" },
  { id: "hamstrings", label: "Hamstrings", info: "Hamstring strains are common in sprinting sports. Eccentric strengthening (Nordic curls) is highly effective.", color: "#f97316" },
];

export default function BodyMap() {
  const [selected, setSelected] = useState(null);
  const info = BODY_REGIONS.find(r => r.id === selected);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
        {BODY_REGIONS.map(region => (
          <button key={region.id} onClick={() => setSelected(selected === region.id ? null : region.id)}
            className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left border ${selected === region.id ? "text-white border-transparent shadow-sm" : "bg-slate-50 text-slate-600 border-slate-100 hover:border-slate-300"}`}
            style={selected === region.id ? { backgroundColor: region.color, borderColor: region.color } : {}}>
            {region.label}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {info && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="rounded-xl p-4 mt-2" style={{ backgroundColor: info.color + "18", border: `1px solid ${info.color}40` }}>
              <p className="font-semibold mb-1.5" style={{ color: info.color }}>{info.label}</p>
              <p className="text-sm text-slate-700 leading-relaxed">{info.info}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
