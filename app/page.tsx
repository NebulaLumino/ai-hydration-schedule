"use client";

import { useState } from "react";

const ACTIVITY_OPTIONS = ["Sedentary", "Lightly Active", "Moderately Active", "Very Active", "Extremely Active"];
const CLIMATE_OPTIONS = ["Cold / Cool", "Temperate", "Warm / Humid", "Hot / Very Humid"];
const WATER_OPTIONS = ["Low (1-3 glasses/day)", "Moderate (4-6 glasses/day)", "Good (7-9 glasses/day)", "High (10+ glasses/day)"];
const CAFFEINE_OPTIONS = ["None", "Light (1 drink/day)", "Moderate (2-3 drinks/day)", "Heavy (4+ drinks/day)"];
const ALCOHOL_OPTIONS = ["None", "Occasional (1-2 drinks/week)", "Moderate (3-6 drinks/week)", "Regular (daily)"];

export default function Home() {
  const [form, setForm] = useState({
    weight: "",
    activityLevel: "Moderately Active",
    climate: "Temperate",
    waterIntake: "Moderate (4-6 glasses/day)",
    caffeineIntake: "Moderate (2-3 drinks/day)",
    alcoholIntake: "Occasional (1-2 drinks/week)",
    supplements: "",
    healthGoals: "General wellness",
  });
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generate = async () => {
    setLoading(true);
    setError("");
    setPlan("");
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setPlan(data.plan);
    } catch { setError("Failed to connect to the hydration service."); }
    finally { setLoading(false); }
  };

  const copyPlan = () => {
    navigator.clipboard.writeText(plan);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <header className="border-b border-teal-900/50 sticky top-0 z-10 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <span className="text-2xl">💧</span>
          <div>
            <h1 className="text-lg font-bold text-white">AI Hydration & Supplement Schedule</h1>
            <p className="text-xs text-gray-400">Personalized hydration plans · Powered by DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-extrabold text-white">Hydrate smarter, feel better 💧</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Get a personalized daily hydration and supplement schedule tailored to your body, activity level, and goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 rounded-2xl border border-teal-900/40 p-6 space-y-5">
            <h3 className="font-bold text-teal-400 text-sm uppercase tracking-wide">Your Details</h3>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Body Weight (lbs)</label>
              <input type="text" name="weight" value={form.weight} onChange={handleChange}
                placeholder="e.g. 150 lbs"
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Activity Level</label>
                <select name="activityLevel" value={form.activityLevel} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all">
                  {ACTIVITY_OPTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Climate</label>
                <select name="climate" value={form.climate} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all">
                  {CLIMATE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Current Water Intake</label>
                <select name="waterIntake" value={form.waterIntake} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all">
                  {WATER_OPTIONS.map((w) => <option key={w} value={w}>{w}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Caffeine Intake</label>
                <select name="caffeineIntake" value={form.caffeineIntake} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all">
                  {CAFFEINE_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Alcohol Consumption</label>
              <select name="alcoholIntake" value={form.alcoholIntake} onChange={handleChange}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all">
                {ALCOHOL_OPTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Supplements (optional)</label>
              <input type="text" name="supplements" value={form.supplements} onChange={handleChange}
                placeholder="e.g. Vitamin D, Magnesium, Iron, Omega-3..."
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Health Goals</label>
              <input type="text" name="healthGoals" value={form.healthGoals} onChange={handleChange}
                placeholder="e.g. Improve energy, skin health, joint support..."
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all" />
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <span>⚙️ Generating your schedule...</span> : <span>💧 Generate Hydration Plan</span>}
            </button>

            {error && <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">{error}</div>}
          </div>

          <div>
            {plan ? (
              <div className="bg-gray-800/60 rounded-2xl border border-teal-900/40 overflow-hidden h-full">
                <div className="bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">💧 Your Hydration Schedule</h3>
                  <button onClick={copyPlan} className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5 overflow-y-auto max-h-[65vh]">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap" style={{ fontSize: "0.88rem", lineHeight: "1.85" }}>{plan}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 rounded-2xl border border-teal-900/40 p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">💧</span>
                <p className="text-base font-medium text-gray-400">No schedule yet</p>
                <p className="text-xs text-gray-500 mt-1">Enter your details and click Generate</p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6 pb-4">
          AI Hydration Schedule · {new Date().getFullYear()} · Not a substitute for medical advice
        </p>
      </div>
    </main>
  );
}
