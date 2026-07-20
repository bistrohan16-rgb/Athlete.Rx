import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Activity, Shield, Zap, Heart, ChevronRight } from "lucide-react";

export default function Home() {
  const features = [
    { icon: Shield, title: "Injury Prevention", description: "Personalized prehab routines designed for your sport" },
    { icon: Zap, title: "AI-Powered", description: "Smart exercises tailored to your body and goals" },
    { icon: Heart, title: "Track Recovery", description: "Monitor progress and optimize your performance" }
  ];
  const handleGetStarted = () => { window.location.href = "/login"; };
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-emerald-900 overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-[150px]" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-16">
        <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-16 md:mb-24">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500 rounded-xl flex items-center justify-center"><Activity className="w-5 h-5 md:w-6 md:h-6 text-white" /></div>
            <span className="text-xl md:text-2xl font-bold text-white">Athlete<span className="text-emerald-400">Rx</span></span>
          </div>
          <Button onClick={handleGetStarted} variant="outline" className="border-slate-600 text-white hover:bg-white/10 rounded-xl text-sm bg-transparent">Get Started</Button>
        </motion.nav>
        <div className="text-center mb-16 md:mb-24">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-300 text-sm font-medium">Your Personal Prehab Companion</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Train Smarter.<br /><span className="text-emerald-400">Prevent Injuries.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            AI-powered prehab and rehab routines personalized for your sport, body, and goals. Stay in the game longer.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleGetStarted} size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl px-8 py-6 text-lg font-semibold">
              Get Started Free<ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="grid md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4"><feature.icon className="w-6 h-6 text-emerald-400" /></div>
              <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-center">
          <p className="text-slate-500 text-sm mb-4">Trusted by athletes across 15+ sports</p>
          <p className="text-slate-600 text-xs max-w-xl mx-auto leading-relaxed">
            ⚕️ <strong className="text-slate-500">Medical Disclaimer:</strong> AthleteRx is a fitness companion app, not a medical product. It is not a replacement for physiotherapy, medical diagnosis, or professional healthcare advice. Results are not guaranteed. Always consult a qualified healthcare professional before starting any exercise programme, particularly if you have an existing injury or health condition.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
