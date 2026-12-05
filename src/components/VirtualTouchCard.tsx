import React, { useState, useRef } from "react";
import { CoupleProfile, PartnerId, TouchPulse } from "../types";
import { playHeartbeatSound, playKissSound, playChimeSound } from "../utils/audio";
import { Heart, Sparkles, Send, Smile, Copy, Check, MessageCircleHeart, Flame, Compass } from "lucide-react";
import confetti from "canvas-confetti";

interface VirtualTouchCardProps {
  couple: CoupleProfile;
  activePartnerId: PartnerId;
  onUpdateStatus: (status: any, message: string) => void;
}

export const VirtualTouchCard: React.FC<VirtualTouchCardProps> = ({
  couple,
  activePartnerId,
  onUpdateStatus,
}) => {
  const [touchType, setTouchType] = useState<"heartbeat" | "hug" | "kiss" | "sparkle">("heartbeat");
  const [isPressing, setIsPressing] = useState(false);
  const [lastSent, setLastSent] = useState<string | null>(null);
  const [customMsg, setCustomMsg] = useState("");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any[] | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [currentMoodPrompt, setCurrentMoodPrompt] = useState("missing_you");

  const pressTimerRef = useRef<any>(null);
  const activePartner = activePartnerId === "partner1" ? couple.partner1 : couple.partner2;
  const receiverPartner = activePartnerId === "partner1" ? couple.partner2 : couple.partner1;

  // Handle Touch Press
  const handleTouchStart = () => {
    setIsPressing(true);

    if (touchType === "heartbeat") {
      playHeartbeatSound(0.5);
      pressTimerRef.current = setInterval(() => {
        playHeartbeatSound(0.5);
      }, 850);
    } else if (touchType === "kiss") {
      playKissSound();
    } else {
      playChimeSound();
    }
  };

  const handleTouchEnd = () => {
    setIsPressing(false);
    if (pressTimerRef.current) {
      clearInterval(pressTimerRef.current);
      pressTimerRef.current = null;
    }

    const typeLabels = {
      heartbeat: "Heartbeat Pulse",
      hug: "Warm Embrace",
      kiss: "Sweet Kiss",
      sparkle: "Thinking of You Spark",
    };

    setLastSent(`Sent a ${typeLabels[touchType]} to ${receiverPartner.name}! 💕`);

    if (touchType === "heartbeat" || touchType === "kiss") {
      confetti({
        particleCount: 25,
        spread: 60,
        origin: { y: 0.75 },
        colors: ["#f43f5e", "#fb7185", "#fda4af"],
      });
    }

    setTimeout(() => {
      setLastSent(null);
    }, 4000);
  };

  // AI Sweet Check-in generator using Gemini server endpoint
  const handleGenerateAiCheckin = async () => {
    setIsGeneratingAi(true);
    setAiSuggestions(null);
    try {
      const res = await fetch("/api/ai/sweet-checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mood: currentMoodPrompt,
          sender: activePartner.name,
          receiver: receiverPartner.name,
          timeOfDay: new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "night",
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.messages) {
        setAiSuggestions(data.data.messages);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-rose-100 shadow-xs flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
              <MessageCircleHeart className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">Virtual Touch & Pulse</h2>
              <p className="text-xs text-stone-700">Feel each other across {couple.distanceMiles.toLocaleString()} miles</p>
            </div>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-100 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            Synced
          </span>
        </div>

        {/* Touch Type Selector */}
        <div className="grid grid-cols-4 gap-1.5 p-1 bg-stone-100/90 rounded-xl mb-4 text-xs font-medium">
          <button
            id="touch-type-heartbeat"
            onClick={() => setTouchType("heartbeat")}
            className={`py-1.5 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
              touchType === "heartbeat"
                ? "bg-white text-rose-600 shadow-xs font-semibold"
                : "text-stone-700 hover:text-stone-900"
            }`}
          >
            <span>💓</span>
            <span>Heartbeat</span>
          </button>
          <button
            id="touch-type-hug"
            onClick={() => setTouchType("hug")}
            className={`py-1.5 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
              touchType === "hug"
                ? "bg-white text-rose-600 shadow-xs font-semibold"
                : "text-stone-700 hover:text-stone-900"
            }`}
          >
            <span>🤗</span>
            <span>Warm Hug</span>
          </button>
          <button
            id="touch-type-kiss"
            onClick={() => setTouchType("kiss")}
            className={`py-1.5 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
              touchType === "kiss"
                ? "bg-white text-rose-600 shadow-xs font-semibold"
                : "text-stone-700 hover:text-stone-900"
            }`}
          >
            <span>💋</span>
            <span>Sweet Kiss</span>
          </button>
          <button
            id="touch-type-sparkle"
            onClick={() => setTouchType("sparkle")}
            className={`py-1.5 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
              touchType === "sparkle"
                ? "bg-white text-rose-600 shadow-xs font-semibold"
                : "text-stone-700 hover:text-stone-900"
            }`}
          >
            <span>✨</span>
            <span>Spark</span>
          </button>
        </div>

        {/* Interactive Pulse Pad */}
        <div className="flex flex-col items-center justify-center py-4 px-2">
          <div className="relative flex items-center justify-center">
            {/* Ripple rings when pressing */}
            {isPressing && (
              <>
                <div className="absolute w-36 h-36 rounded-full bg-rose-400/20 animate-ping"></div>
                <div className="absolute w-44 h-44 rounded-full bg-rose-300/15 animate-pulse"></div>
              </>
            )}

            <button
              id="virtual-touch-pad"
              onMouseDown={handleTouchStart}
              onMouseUp={handleTouchEnd}
              onMouseLeave={() => isPressing && handleTouchEnd()}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className={`w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all duration-300 cursor-pointer select-none shadow-lg ${
                isPressing
                  ? "bg-gradient-to-tr from-rose-600 to-pink-600 scale-95 shadow-rose-500/40 text-white"
                  : "bg-gradient-to-tr from-rose-500 to-pink-400 hover:scale-105 shadow-rose-500/25 text-white"
              }`}
            >
              {touchType === "heartbeat" && (
                <Heart className={`w-10 h-10 fill-white ${isPressing ? "scale-125 transition-transform" : ""}`} />
              )}
              {touchType === "hug" && <span className="text-3xl">🤗</span>}
              {touchType === "kiss" && <span className="text-3xl">💋</span>}
              {touchType === "sparkle" && <Sparkles className="w-10 h-10 text-amber-200 fill-amber-200" />}

              <span className="text-[11px] font-semibold mt-1 tracking-wide uppercase">
                {isPressing ? "Sending..." : "Hold to Send"}
              </span>
            </button>
          </div>

          <p className="text-xs text-stone-700 mt-3 text-center">
            Press and hold to transmit your rhythm to <span className="font-semibold text-stone-700">{receiverPartner.name}</span>
          </p>

          {lastSent && (
            <div className="mt-2 text-xs font-medium text-rose-700 bg-rose-50 px-3 py-1.5 rounded-full border border-rose-200 animate-fade-in flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              <span>{lastSent}</span>
            </div>
          )}
        </div>
      </div>

      {/* AI Sweet Messages / Check-in Assistant */}
      <div className="mt-4 pt-3 border-t border-stone-100">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            <span>AI Sweet Check-in Assistant</span>
          </div>
          <button
            id="generate-sweet-checkin-btn"
            onClick={handleGenerateAiCheckin}
            disabled={isGeneratingAi}
            className="text-xs font-semibold text-rose-700 hover:text-rose-800 disabled:opacity-50 flex items-center gap-1 cursor-pointer"
          >
            {isGeneratingAi ? "Crafting with Gemini..." : "Generate Ideas ✨"}
          </button>
        </div>

        {/* Mood Selector pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-2.5 text-[11px]">
          {[
            { id: "missing_you", label: "Missing You 🥺" },
            { id: "morning", label: "Good Morning ☀️" },
            { id: "night", label: "Good Night 🌙" },
            { id: "comfort", label: "Bad Day Hug 🫂" },
            { id: "flirty", label: "Playful & Flirty 😏" },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setCurrentMoodPrompt(m.id);
                if (aiSuggestions) handleGenerateAiCheckin();
              }}
              className={`px-2 py-1 rounded-full whitespace-nowrap border transition-colors cursor-pointer ${
                currentMoodPrompt === m.id
                  ? "bg-rose-100 text-rose-700 border-rose-300 font-semibold"
                  : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* AI Output preview */}
        {aiSuggestions && (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {aiSuggestions.map((msg, i) => (
              <div
                key={i}
                className="p-2.5 rounded-lg bg-rose-50/60 border border-rose-100 text-xs text-stone-800 flex items-start justify-between gap-2"
              >
                <div>
                  <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block mb-0.5">
                    {msg.vibe}
                  </span>
                  <p className="leading-relaxed">{msg.text}</p>
                </div>
                <button
                  onClick={() => handleCopyText(msg.text, `msg-${i}`)}
                  className="p-1.5 text-stone-700 hover:text-rose-600 rounded bg-white border border-stone-200 hover:border-rose-300 transition-colors shrink-0"
                  title="Copy message"
                >
                  {copiedId === `msg-${i}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
