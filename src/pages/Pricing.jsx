import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  Check, Sparkles, Star, Zap, Users, Brain,
  ChevronRight, Shield, Activity, Crown, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createPageUrl } from "@/utils";
import { useSubscription } from "@/hooks/useSubscription";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "£0",
    period: "forever",
    description: "Get started with the basics",
    color: "slate",
    icon: Activity,
    features: [
      "AI-generated personalized plan (1x)",
      "Up to 3 routines",
      "Exercise library access",
      "Basic body map",
      "Workout logging",
    ],
    locked: [
      "Unlimited AI plan regeneration",
      "Advanced analytics & trends",
      "AI Coach chat",
      "Diet plan generator",
      "Sport-specific injury plans",
      "Coach management tools",
    ],
    cta: "Current Plan",
    disabled: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: "£9.99",
    yearlyPrice: "£7.99",
    period: "/ month",
    description: "Everything you need to perform at your best",
    color: "amber",
    icon: Sparkles,
    badge: "Most Popular",
    priceId: import.meta.env.VITE_STRIPE_PREMIUM_PRICE_ID,
    features: [
      "Everything in Free",
      "Unlimited AI plan regeneration",
      "Advanced analytics & progress trends",
      "AI Coach — unlimited chat",
      "Personalized diet plan generator",
      "Sport-specific injury prevention plans",
      "Priority body map with detailed guides",
      "Export workout history",
    ],
    locked: ["Coach dashboard & athlete management"],
    cta: "Upgrade to Premium",
    highlight: true,
  },
  {
    id: "coach",
    name: "Coach",
    price: "£24.99",
    yearlyPrice: "£19.99",
    period: "/ month",
    description: "Manage athletes & grow your coaching practice",
    color: "violet",
    icon: Crown,
    badge: "For Coaches",
    priceId: import.meta.env.VITE_STRIPE_COACH_PRICE_ID,
    features: [
      "Everything in Premium",
      "Coach dashboard",
      "Manage up to 20 athletes",
      "View athlete progress & activity",
      "Assign custom routines to athletes",
      "Athlete injury & health overview",
      "Coach profile & unique invite code",
      "Athlete messaging (coming soon)",
    ],
    locked: [],
    cta: "Upgrade to Coach",
  },
];

const PREMIUM_FEATURES = [
  { icon: Brain, label: "AI Coach", desc: "Unlimited personalised guidance on injury, nutrition & recovery" },
  { icon: Zap, label: "Unlimited Regeneration", desc: "Re-generate your plan as your goals and fitness evolve" },
  { icon: Shield, label: "Sport Plans", desc: "Detailed injury prevention blueprints for every sport" },
  { icon: Users, label: "Coach Tools", desc: "Manage athletes, track their progress and assign routines" },
];

export default function Pricing() {
  const navigate = useNavigate();
  const { user, plan: currentPlan, isLoading } = useSubscription();
  const [upgrading, setUpgrading] = useState(null);
  const [billing, setBilling] = useState("monthly");

  const colorMap = {
    slate:  { ring: "ring-slate-200",  bg: "bg-slate-50",  btn: "bg-slate-800 hover:bg-slate-700",  badge: "bg-slate-100 text-slate-600",  icon: "bg-slate-100 text-slate-600"  },
    amber:  { ring: "ring-amber-400",  bg: "bg-amber-50",  btn: "bg-amber-500 hover:bg-amber-600",  badge: "bg-amber-100 text-amber-700",  icon: "bg-amber-100 text-amber-600"  },
    violet: { ring: "ring-violet-400", bg: "bg-violet-50", btn: "bg-violet-600 hover:bg-violet-700", badge: "bg-violet-100 text-violet-700", icon: "bg-violet-100 text-violet-600" },
  };

  const handleUpgrade = async (plan) => {
    if (plan.id === currentPlan || plan.id === 'free') return;
    if (!user) { navigate('/login'); return; }

    setUpgrading(plan.id);

    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          priceId: plan.priceId,
          userId: user.id,
          userEmail: user.email,
          planId: plan.id,
        }),
      });

      const { url, error } = await response.json();
      if (error) throw new Error(error);

      // Redirect to Stripe Checkout
      window.location.href = url;
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setUpgrading(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 px-4 pt-12 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Unlock your full athletic potential
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Simple, transparent pricing</h1>
          <p className="text-slate-400 text-base max-w-md mx-auto">Start free, upgrade when you're ready. Cancel anytime.</p>
        </motion.div>
      </div>

      {/* Feature highlights */}
      <div className="max-w-5xl mx-auto px-4 -mt-6 mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {PREMIUM_FEATURES.map((f, i) => (
            <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto mb-2">
                <f.icon className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="font-semibold text-slate-900 text-sm">{f.label}</p>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-tight">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Billing toggle */}
      <div className="flex justify-center mb-8 -mt-2">
        <div className="inline-flex items-center bg-white border border-slate-200 rounded-full p-1 shadow-sm">
          <button onClick={() => setBilling("monthly")}
            className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all ${billing === "monthly" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-700"}`}>
            Monthly
          </button>
          <button onClick={() => setBilling("yearly")}
            className={`px-5 py-1.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${billing === "yearly" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-700"}`}>
            Yearly
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${billing === "yearly" ? "bg-emerald-400 text-white" : "bg-emerald-100 text-emerald-700"}`}>
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="max-w-5xl mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-3 gap-5">
          {PLANS.map((plan, i) => {
            const c = colorMap[plan.color];
            const isCurrent = currentPlan === plan.id;

            return (
              <motion.div key={plan.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
                className={`relative bg-white rounded-3xl border-2 p-6 flex flex-col ${plan.highlight ? `ring-2 ${c.ring} shadow-xl` : "border-slate-200 shadow-sm"}`}>
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1 rounded-full ${c.badge}`}>
                    {plan.badge}
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.icon}`}>
                    <plan.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{plan.name}</p>
                    {isCurrent && (
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Current Plan</span>
                    )}
                  </div>
                </div>

                <div className="mb-4">
                  {plan.id === "free" ? (
                    <>
                      <span className="text-3xl font-extrabold text-slate-900">£0</span>
                      <span className="text-sm text-slate-400 ml-1">forever</span>
                    </>
                  ) : (
                    <>
                      <span className="text-3xl font-extrabold text-slate-900">
                        {billing === "yearly" ? plan.yearlyPrice : plan.price}
                      </span>
                      <span className="text-sm text-slate-400 ml-1">/ month</span>
                      {billing === "yearly" && (
                        <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Billed yearly — save 20%</p>
                      )}
                    </>
                  )}
                  <p className="text-xs text-slate-500 mt-1">{plan.description}</p>
                </div>

                <Button onClick={() => handleUpgrade(plan)}
                  disabled={isCurrent || upgrading !== null || isLoading || plan.id === 'free'}
                  className={`w-full rounded-xl mb-5 text-white ${isCurrent || plan.id === 'free' ? "bg-slate-100 text-slate-400 cursor-default" : c.btn}`}>
                  {upgrading === plan.id ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : isCurrent ? (
                    <Check className="w-4 h-4 mr-2" />
                  ) : (
                    <ChevronRight className="w-4 h-4 mr-2" />
                  )}
                  {isCurrent ? "Current Plan" : plan.cta}
                </Button>

                <div className="space-y-2 flex-1">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700">{f}</span>
                    </div>
                  ))}
                  {plan.locked?.map(f => (
                    <div key={f} className="flex items-start gap-2 text-sm opacity-40">
                      <div className="w-4 h-4 mt-0.5 flex-shrink-0 flex items-center justify-center">
                        <div className="w-3 h-px bg-slate-400" />
                      </div>
                      <span className="text-slate-500 line-through">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
        <p className="text-center text-xs text-slate-400 mt-8">
          Payments are processed securely by Stripe. Cancel anytime from your account settings.
        </p>
      </div>
    </div>
  );
}
