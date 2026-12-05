import React, { useEffect, useState } from "react";
import { CoupleProfile, ReunionItem } from "../types";
import { getReunionCountdown } from "../utils/storage";
import { Plane, Calendar, CheckSquare, Square, Plus, Sparkles, MapPin, Gift, Luggage } from "lucide-react";
import confetti from "canvas-confetti";

interface ReunionCountdownCardProps {
  couple: CoupleProfile;
  reunionItems: ReunionItem[];
  onToggleItem: (id: string) => void;
  onAddItem: (title: string, category: "bucket_list" | "packing" | "booking") => void;
}

export const ReunionCountdownCard: React.FC<ReunionCountdownCardProps> = ({
  couple,
  reunionItems,
  onToggleItem,
  onAddItem,
}) => {
  const [countdown, setCountdown] = useState(getReunionCountdown(couple.nextReunionDate));
  const [activeTab, setActiveTab] = useState<"bucket_list" | "packing">("bucket_list");
  const [newItemTitle, setNewItemTitle] = useState("");
  const [isPlanningAi, setIsPlanningAi] = useState(false);
  const [aiReunionPlan, setAiReunionPlan] = useState<any | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = getReunionCountdown(couple.nextReunionDate);
      setCountdown(updated);
      if (updated.days === 0 && updated.hours === 0 && updated.minutes === 0 && updated.seconds === 0) {
        confetti({ particleCount: 80, spread: 90 });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [couple.nextReunionDate]);

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle.trim()) return;
    onAddItem(newItemTitle.trim(), activeTab);
    setNewItemTitle("");
  };

  const handleGenerateAiPlan = async () => {
    setIsPlanningAi(true);
    try {
      const res = await fetch("/api/ai/reunion-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cityOrLocation: couple.reunionCity || `${couple.partner2.city}`,
          daysCount: 4,
          style: "deeply romantic, cozy, and exploratory",
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setAiReunionPlan(data.data);
        setShowAiModal(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsPlanningAi(false);
    }
  };

  const filteredItems = reunionItems.filter((i) => i.category === activeTab);
  const completedCount = filteredItems.filter((i) => i.completed).length;

  return (
    <div className="bg-white rounded-2xl p-5 border border-purple-100 shadow-xs flex flex-col justify-between">
      {/* Countdown Hero */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
              <Plane className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">Next Reunion Countdown</h2>
              <div className="flex items-center gap-1 text-xs text-stone-700">
                <MapPin className="w-3 h-3 text-purple-500" />
                <span>{couple.reunionCity || "London Heathrow"}</span>
              </div>
            </div>
          </div>
          <button
            id="plan-reunion-gemini-btn"
            onClick={handleGenerateAiPlan}
            disabled={isPlanningAi}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-500" />
            <span>{isPlanningAi ? "Planning..." : "AI Reunion Plan"}</span>
          </button>
        </div>

        {/* Big Digital Countdown Grid */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="bg-gradient-to-b from-purple-50 to-stone-50 border border-purple-100 rounded-xl p-2.5 text-center">
            <span className="block text-2xl font-black text-purple-950 font-mono tracking-tight">
              {countdown.days}
            </span>
            <span className="text-[10px] font-semibold text-purple-800 uppercase tracking-wider">Days</span>
          </div>
          <div className="bg-gradient-to-b from-purple-50 to-stone-50 border border-purple-100 rounded-xl p-2.5 text-center">
            <span className="block text-2xl font-black text-purple-950 font-mono tracking-tight">
              {countdown.hours.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-semibold text-purple-800 uppercase tracking-wider">Hours</span>
          </div>
          <div className="bg-gradient-to-b from-purple-50 to-stone-50 border border-purple-100 rounded-xl p-2.5 text-center">
            <span className="block text-2xl font-black text-purple-950 font-mono tracking-tight">
              {countdown.minutes.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-semibold text-purple-800 uppercase tracking-wider">Mins</span>
          </div>
          <div className="bg-gradient-to-b from-purple-50 to-stone-50 border border-purple-100 rounded-xl p-2.5 text-center">
            <span className="block text-2xl font-black text-purple-600 font-mono tracking-tight animate-pulse">
              {countdown.seconds.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-semibold text-purple-800 uppercase tracking-wider">Secs</span>
          </div>
        </div>

        {/* Airport Flight Board Aesthetic Banner */}
        <div className="bg-stone-900 text-amber-300 rounded-xl p-3 mb-4 font-mono text-xs flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></div>
            <span>FLIGHT TO REUNION</span>
          </div>
          <span className="text-stone-400">{couple.nextReunionDate}</span>
        </div>

        {/* Checklist & Bucket List Tabs */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg text-xs font-medium">
              <button
                onClick={() => setActiveTab("bucket_list")}
                className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all ${
                  activeTab === "bucket_list"
                    ? "bg-white text-purple-700 shadow-2xs font-semibold"
                    : "text-stone-700 hover:text-stone-900"
                }`}
              >
                <Gift className="w-3 h-3" />
                <span>Reunion Bucket List</span>
              </button>
              <button
                onClick={() => setActiveTab("packing")}
                className={`flex items-center gap-1 px-2 py-1 rounded-md transition-all ${
                  activeTab === "packing"
                    ? "bg-white text-purple-700 shadow-2xs font-semibold"
                    : "text-stone-700 hover:text-stone-900"
                }`}
              >
                <Luggage className="w-3 h-3" />
                <span>Packing & Prep</span>
              </button>
            </div>
            <span className="text-[11px] text-stone-700">
              {completedCount} / {filteredItems.length} ready
            </span>
          </div>

          {/* List items */}
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onToggleItem(item.id)}
                className={`flex items-center gap-2 p-2 rounded-lg text-xs transition-colors cursor-pointer border ${
                  item.completed
                    ? "bg-purple-50/50 text-stone-600 border-purple-100 line-through"
                    : "bg-white text-stone-800 border-stone-200 hover:border-purple-200"
                }`}
              >
                {item.completed ? (
                  <CheckSquare className="w-4 h-4 text-purple-600 shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-stone-400 shrink-0" />
                )}
                <span className="flex-1">{item.title}</span>
              </div>
            ))}
          </div>

          {/* Quick Add input */}
          <form onSubmit={handleCreateItem} className="flex items-center gap-1.5 mt-2">
            <input
              type="text"
              value={newItemTitle}
              onChange={(e) => setNewItemTitle(e.target.value)}
              placeholder={
                activeTab === "bucket_list"
                  ? "Add reunion bucket list idea (e.g. Picnic in Hyde Park)..."
                  : "Add item to pack (e.g. Polaroid camera)..."
              }
              className="flex-1 px-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-purple-400 focus:bg-white text-stone-800 placeholder-stone-500"
            />
            <button
              type="submit"
              className="px-2.5 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1 shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>
      </div>

      {/* AI Reunion Plan Modal */}
      {showAiModal && aiReunionPlan && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-purple-100">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900">{aiReunionPlan.headline}</h3>
                  <p className="text-xs text-stone-700">Destination: {aiReunionPlan.destination}</p>
                </div>
              </div>
              <button
                onClick={() => setShowAiModal(false)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* First Hour Ritual */}
            <div className="p-3 bg-purple-50 border border-purple-100 rounded-xl mb-4">
              <span className="text-[11px] font-bold text-purple-700 uppercase tracking-wider block mb-1">
                🌟 First Hour Arrival Ritual
              </span>
              <p className="text-xs text-stone-800 leading-relaxed">{aiReunionPlan.firstHourRitual}</p>
            </div>

            {/* Bucket list ideas */}
            <div className="mb-4">
              <h4 className="text-xs font-bold text-stone-900 mb-2 uppercase tracking-wider">
                Curated Reunion Bucket List
              </h4>
              <div className="space-y-2">
                {aiReunionPlan.bucketList?.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-stone-50 border border-stone-200 flex items-start gap-2.5 text-xs"
                  >
                    <span className="text-lg">{item.emoji || "✨"}</span>
                    <div>
                      <span className="font-semibold text-stone-900 block">{item.title}</span>
                      <span className="text-stone-700">{item.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Day by Day */}
            {aiReunionPlan.dayByDay && (
              <div className="mb-4">
                <h4 className="text-xs font-bold text-stone-900 mb-2 uppercase tracking-wider">
                  Weekend Highlights
                </h4>
                <div className="space-y-2">
                  {aiReunionPlan.dayByDay.map((day: any, idx: number) => (
                    <div key={idx} className="p-2.5 bg-stone-50 rounded-lg text-xs">
                      <span className="font-bold text-purple-900 block">{day.day}</span>
                      <p className="text-stone-700 mt-0.5">{day.highlights}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => {
                // Add AI bucket list items to checklist
                aiReunionPlan.bucketList?.forEach((b: any) => {
                  onAddItem(b.title, "bucket_list");
                });
                setShowAiModal(false);
                confetti({ particleCount: 40, spread: 60 });
              }}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              Add These to Our Reunion Bucket List ✨
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
