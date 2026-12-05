import React, { useState } from "react";
import { CoupleProfile, DailySpark, PartnerId } from "../types";
import { Sparkles, MessageSquare, Lock, Unlock, RefreshCw, Send, CheckCircle2, ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";

interface DailySparksCardProps {
  sparks: DailySpark[];
  couple: CoupleProfile;
  activePartnerId: PartnerId;
  onSaveAnswer: (sparkId: string, partnerId: PartnerId, answer: string) => void;
  onAddSparks: (newSparks: DailySpark[]) => void;
}

export const DailySparksCard: React.FC<DailySparksCardProps> = ({
  sparks,
  couple,
  activePartnerId,
  onSaveAnswer,
  onAddSparks,
}) => {
  const [selectedSparkIndex, setSelectedSparkIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("deep");
  const [showForceReveal, setShowForceReveal] = useState(false);

  const activeSpark = sparks[selectedSparkIndex] || sparks[0];
  const activePartner = activePartnerId === "partner1" ? couple.partner1 : couple.partner2;
  const otherPartner = activePartnerId === "partner1" ? couple.partner2 : couple.partner1;

  const myAnswer =
    activePartnerId === "partner1" ? activeSpark?.partner1Answer : activeSpark?.partner2Answer;
  const theirAnswer =
    activePartnerId === "partner1" ? activeSpark?.partner2Answer : activeSpark?.partner1Answer;

  const bothAnswered = Boolean(activeSpark?.partner1Answer && activeSpark?.partner2Answer);
  const isUnlocked = bothAnswered || showForceReveal;

  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAnswer.trim() || !activeSpark) return;
    onSaveAnswer(activeSpark.id, activePartnerId, currentAnswer.trim());
    setCurrentAnswer("");
    confetti({ particleCount: 25, spread: 50 });
  };

  const handleGenerateAiSparks = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch("/api/ai/sparks-prompts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: selectedCategory,
          count: 4,
        }),
      });

      const data = await res.json();
      if (data.success && data.data?.questions) {
        const mapped: DailySpark[] = data.data.questions.map((q: any, i: number) => ({
          id: `ai-spark-${Date.now()}-${i}`,
          question: q.question,
          followUp: q.followUp || "",
          category: selectedCategory as any,
          date: new Date().toISOString().split("T")[0],
        }));
        onAddSparks(mapped);
        setSelectedSparkIndex(0);
        confetti({ particleCount: 30, spread: 60 });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const categoryLabels: Record<string, { label: string; color: string }> = {
    deep: { label: "Deep Soul Connection", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    future_dreams: { label: "Future Dreams & Home", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    spicy_and_flirty: { label: "Flirty & Intimacy", color: "bg-rose-50 text-rose-700 border-rose-200" },
    nostalgia_and_memories: { label: "Shared Memories", color: "bg-amber-50 text-amber-700 border-amber-200" },
    funny_hypotheticals: { label: "Playful Hypotheticals", color: "bg-purple-50 text-purple-700 border-purple-200" },
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-xs flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">Daily Connection Sparks</h2>
              <p className="text-xs text-stone-700">Answer together to bridge the emotional distance</p>
            </div>
          </div>

          {/* AI Generator trigger */}
          <button
            id="generate-sparks-btn"
            onClick={handleGenerateAiSparks}
            disabled={isGeneratingAi}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingAi ? "animate-spin" : ""}`} />
            <span>{isGeneratingAi ? "Generating..." : "New AI Sparks"}</span>
          </button>
        </div>

        {/* Category selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-3 text-[11px]">
          {Object.entries(categoryLabels).map(([key, info]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-2 py-1 rounded-full whitespace-nowrap border transition-colors cursor-pointer ${
                selectedCategory === key
                  ? "bg-indigo-600 text-white border-indigo-600 font-semibold shadow-2xs"
                  : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
              }`}
            >
              {info.label}
            </button>
          ))}
        </div>

        {/* Question Card Display */}
        {activeSpark ? (
          <div className="p-4 bg-gradient-to-br from-indigo-50/60 via-purple-50/30 to-stone-50 rounded-xl border border-indigo-100/80 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
                  categoryLabels[activeSpark.category]?.color || "bg-indigo-50 text-indigo-700"
                }`}
              >
                {categoryLabels[activeSpark.category]?.label || "Daily Spark"}
              </span>

              {/* Spark navigation dots */}
              <div className="flex items-center gap-1">
                {sparks.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSparkIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === selectedSparkIndex ? "bg-indigo-600 w-4" : "bg-stone-300 hover:bg-stone-400"
                    }`}
                  />
                ))}
              </div>
            </div>

            <h3 className="text-sm sm:text-base font-bold text-stone-900 leading-snug">
              "{activeSpark.question}"
            </h3>

            {activeSpark.followUp && (
              <p className="text-xs text-stone-700 mt-1 italic font-serif">
                Follow-up prompt: {activeSpark.followUp}
              </p>
            )}
          </div>
        ) : null}

        {/* Answers Section */}
        <div className="space-y-2.5 mb-4">
          {/* Active User's Answer */}
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-stone-900 flex items-center gap-1.5">
                <span>{activePartner.avatarEmoji}</span>
                <span>{activePartner.name}'s Answer (You)</span>
              </span>
              {myAnswer && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
            </div>

            {myAnswer ? (
              <p className="text-stone-800 leading-relaxed font-medium bg-white p-2 rounded-lg border border-stone-100">
                {myAnswer}
              </p>
            ) : (
              <form onSubmit={handleSubmitAnswer} className="mt-2">
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  rows={2}
                  placeholder={`Share your authentic answer, ${activePartner.name}...`}
                  className="w-full text-xs p-2 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-400 text-stone-800 placeholder-stone-400"
                />
                <button
                  type="submit"
                  className="mt-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ml-auto cursor-pointer"
                >
                  <Send className="w-3 h-3" />
                  <span>Submit Answer</span>
                </button>
              </form>
            )}
          </div>

          {/* Other Partner's Answer (Locked until both answer or peek) */}
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-stone-900 flex items-center gap-1.5">
                <span>{otherPartner.avatarEmoji}</span>
                <span>{otherPartner.name}'s Answer</span>
              </span>
              {theirAnswer ? (
                isUnlocked ? (
                  <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 font-semibold flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> Answered & Locked
                  </span>
                )
              ) : (
                <span className="text-[10px] text-stone-600">Waiting for answer...</span>
              )}
            </div>

            {theirAnswer ? (
              isUnlocked ? (
                <p className="text-stone-800 leading-relaxed font-medium bg-white p-2 rounded-lg border border-stone-100">
                  {theirAnswer}
                </p>
              ) : (
                <div className="p-3 bg-amber-50/70 border border-amber-200/60 rounded-lg text-center">
                  <p className="text-[11px] text-amber-900 font-medium mb-1">
                    🔒 {otherPartner.name} has submitted their answer! Submit yours above to reveal both.
                  </p>
                  <button
                    onClick={() => setShowForceReveal(true)}
                    className="text-[10px] font-bold text-amber-700 hover:text-amber-800 underline cursor-pointer"
                  >
                    (Or click here to peek)
                  </button>
                </div>
              )
            ) : (
              <p className="text-stone-600 italic text-[11px] p-2 bg-white/50 rounded-lg">
                {otherPartner.name} hasn't answered this spark yet today.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer next prompt switcher */}
      <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-700">
        <span>Prompt {selectedSparkIndex + 1} of {sparks.length}</span>
        <button
          onClick={() => setSelectedSparkIndex((prev) => (prev + 1) % sparks.length)}
          className="font-bold text-indigo-700 hover:text-indigo-800 flex items-center gap-0.5 cursor-pointer"
        >
          <span>Next Prompt</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
