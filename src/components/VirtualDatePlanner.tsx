import React, { useState } from "react";
import { CoupleProfile, PartnerId, VirtualDatePlan } from "../types";
import { Sparkles, Wine, Calendar, Clock, Music, CheckCircle2, ChevronDown, ChevronUp, Plus, Lightbulb } from "lucide-react";
import confetti from "canvas-confetti";

interface VirtualDatePlannerProps {
  dates: VirtualDatePlan[];
  couple: CoupleProfile;
  activePartnerId: PartnerId;
  onAddDatePlan: (plan: VirtualDatePlan) => void;
}

export const VirtualDatePlanner: React.FC<VirtualDatePlannerProps> = ({
  dates,
  couple,
  activePartnerId,
  onAddDatePlan,
}) => {
  const [selectedDateId, setSelectedDateId] = useState<string>(dates[0]?.id || "");
  const [showAiModal, setShowAiModal] = useState(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // AI Form inputs
  const [vibe, setVibe] = useState("cozy, candlelit, and romantic");
  const [duration, setDuration] = useState("1.5 hours");
  const [interests, setInterests] = useState("Italian cooking, shared playlists, deep life questions");

  const selectedDate = dates.find((d) => d.id === selectedDateId) || dates[0];

  const handleGenerateAiDate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingAi(true);
    try {
      const res = await fetch("/api/ai/virtual-date", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vibe,
          duration,
          interests,
          timeZoneDifference: `${couple.partner1.name} in ${couple.partner1.city} and ${couple.partner2.name} in ${couple.partner2.city}`,
        }),
      });

      const data = await res.json();
      if (data.success && data.data) {
        const d = data.data;
        const newPlan: VirtualDatePlan = {
          id: `date-ai-${Date.now()}`,
          title: d.title || "Custom Virtual Date",
          tagline: d.tagline || "A magical evening planned across the miles.",
          vibeEmoji: d.vibeEmoji || "🍷",
          prepChecklist: d.prepChecklist || [],
          timeline: d.timeline || [],
          conversationSpark: d.conversationSpark || "What made you fall in love with me?",
          musicMood: d.musicMood || "Acoustic indie & soft jazz",
          isCustomAi: true,
          createdAt: new Date().toISOString().split("T")[0],
        };

        onAddDatePlan(newPlan);
        setSelectedDateId(newPlan.id);
        setShowAiModal(false);
        confetti({ particleCount: 35, spread: 60 });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-stone-100 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
            <Wine className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-stone-900">Virtual Date Night Hub</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold border border-amber-200">
                {dates.length} Curated Dates
              </span>
            </div>
            <p className="text-xs text-stone-700">
              Synchronized long-distance dates that feel like you're in the same room
            </p>
          </div>
        </div>

        {/* AI Date Planner Trigger */}
        <button
          id="plan-date-open-btn"
          onClick={() => setShowAiModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Plan Custom Date with AI</span>
        </button>
      </div>

      {/* Date Cards Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        {dates.map((d) => (
          <div
            key={d.id}
            onClick={() => setSelectedDateId(d.id)}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
              selectedDate?.id === d.id
                ? "bg-amber-50/70 border-amber-300 shadow-2xs"
                : "bg-stone-50/60 border-stone-200 hover:border-stone-300"
            }`}
          >
            <span className="text-2xl p-2 rounded-lg bg-white shadow-2xs border border-stone-100">
              {d.vibeEmoji}
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-xs sm:text-sm text-stone-900 truncate">{d.title}</h3>
              <p className="text-[11px] text-stone-700 line-clamp-1 mt-0.5">{d.tagline}</p>
              {d.isCustomAi && (
                <span className="text-[9px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.2 rounded-full mt-1 inline-block">
                  AI Crafted
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Active Date Blueprint Details */}
      {selectedDate && (
        <div className="bg-stone-50/70 border border-stone-200/80 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-stone-200/70 mb-4 flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedDate.vibeEmoji}</span>
                <h3 className="text-base sm:text-lg font-bold text-stone-900">{selectedDate.title}</h3>
              </div>
              <p className="text-xs text-stone-700 mt-0.5">{selectedDate.tagline}</p>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 text-stone-700 flex items-center gap-1 font-medium">
                <Music className="w-3.5 h-3.5 text-amber-600" />
                <span>{selectedDate.musicMood}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Prep checklist & Conversation spark */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  <span>Prep Checklist (Before Calling)</span>
                </h4>
                <div className="space-y-2">
                  {selectedDate.prepChecklist.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 bg-white rounded-xl border border-stone-200 text-xs text-stone-800 flex items-start gap-2"
                    >
                      <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.2">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conversation Spark */}
              {selectedDate.conversationSpark && (
                <div className="p-3.5 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1">
                    <Lightbulb className="w-4 h-4 text-amber-600" />
                    <span>Table Conversation Spark</span>
                  </div>
                  <p className="text-xs text-amber-950 font-serif italic leading-relaxed">
                    "{selectedDate.conversationSpark}"
                  </p>
                </div>
              )}
            </div>

            {/* Right: Step-by-Step Timeline */}
            <div>
              <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Synchronized Timeline & Activities</span>
              </h4>
              <div className="space-y-2.5">
                {selectedDate.timeline.map((step, idx) => (
                  <div key={idx} className="p-3 bg-white rounded-xl border border-stone-200 text-xs">
                    <span className="font-bold text-stone-900 block mb-0.5 text-amber-900">
                      {step.phase}
                    </span>
                    <p className="text-stone-700 leading-relaxed">{step.activity}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plan Custom AI Date Modal */}
      {showAiModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900">Plan Virtual Date with Gemini</h3>
                  <p className="text-xs text-stone-700">Tailored to your couple vibe and timezones</p>
                </div>
              </div>
              <button
                onClick={() => setShowAiModal(false)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGenerateAiDate} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Date Theme / Atmosphere</label>
                <select
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                >
                  <option value="cozy, candlelit, and romantic with shared food">Cozy Trattoria & Candlelit Dinner</option>
                  <option value="stargazing, lo-fi beats, and deep future talks">Late Night Stargazing & Dreams</option>
                  <option value="competitive gaming, trivia showdown, and playful bets">Multiplayer Gaming & Trivia Showdown</option>
                  <option value="digital museum tour and virtual Paris/Tokyo walking tour">Virtual City Tour & Exploration</option>
                  <option value="pillow fort movie marathon and synced popcorn">Pillow Fort Movie Marathon</option>
                  <option value="wine tasting and painting each other's portraits">Sip & Paint Portrait Challenge</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Available Duration</label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="e.g. 1.5 hours"
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Shared Likes / Food / Music</label>
                  <input
                    type="text"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="e.g. Sushi, jazz, travel dreams"
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAiModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGeneratingAi}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isGeneratingAi ? "Architecting with Gemini..." : "Generate Date Blueprint ✨"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
