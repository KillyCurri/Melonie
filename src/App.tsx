/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CoupleProfile, DailySpark, LoveLetter, MemoryMoment, PartnerId, ReunionItem, VirtualDatePlan } from "./types";
import {
  INITIAL_COUPLE,
  INITIAL_DATES,
  INITIAL_LETTERS,
  INITIAL_MEMORIES,
  INITIAL_REUNION_ITEMS,
  INITIAL_SPARKS,
  getLocalData,
  setLocalData,
} from "./utils/storage";
import { playHeartbeatSound } from "./utils/audio";
import { Header } from "./components/Header";
import { VirtualTouchCard } from "./components/VirtualTouchCard";
import { ReunionCountdownCard } from "./components/ReunionCountdownCard";
import { OpenWhenEnvelopes } from "./components/OpenWhenEnvelopes";
import { DailySparksCard } from "./components/DailySparksCard";
import { VirtualDatePlanner } from "./components/VirtualDatePlanner";
import { MemoryScrapbook } from "./components/MemoryScrapbook";
import { SettingsModal } from "./components/SettingsModal";
import { Heart, Mail, Sparkles, Wine, Camera, Clock, MessageCircleHeart } from "lucide-react";
import confetti from "canvas-confetti";

export default function App() {
  // State with local persistence
  const [couple, setCouple] = useState<CoupleProfile>(() => getLocalData("couple_profile", INITIAL_COUPLE));
  const [activePartnerId, setActivePartnerId] = useState<PartnerId>(() => getLocalData("active_partner_id", "partner1"));
  const [letters, setLetters] = useState<LoveLetter[]>(() => getLocalData("letters", INITIAL_LETTERS));
  const [sparks, setSparks] = useState<DailySpark[]>(() => getLocalData("sparks", INITIAL_SPARKS));
  const [dates, setDates] = useState<VirtualDatePlan[]>(() => getLocalData("dates", INITIAL_DATES));
  const [memories, setMemories] = useState<MemoryMoment[]>(() => getLocalData("memories", INITIAL_MEMORIES));
  const [reunionItems, setReunionItems] = useState<ReunionItem[]>(() => getLocalData("reunion_items", INITIAL_REUNION_ITEMS));

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<"hub" | "letters" | "dates" | "memories">("hub");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showPulseOverlay, setShowPulseOverlay] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    setLocalData("couple_profile", couple);
  }, [couple]);

  useEffect(() => {
    setLocalData("active_partner_id", activePartnerId);
  }, [activePartnerId]);

  useEffect(() => {
    setLocalData("letters", letters);
  }, [letters]);

  useEffect(() => {
    setLocalData("sparks", sparks);
  }, [sparks]);

  useEffect(() => {
    setLocalData("dates", dates);
  }, [dates]);

  useEffect(() => {
    setLocalData("memories", memories);
  }, [memories]);

  useEffect(() => {
    setLocalData("reunion_items", reunionItems);
  }, [reunionItems]);

  // Handlers
  const handleOpenLetter = (letterId: string) => {
    setLetters((prev) =>
      prev.map((l) =>
        l.id === letterId
          ? { ...l, isOpened: true, openedAt: new Date().toISOString().split("T")[0] }
          : l
      )
    );
  };

  const handleCreateLetter = (newLetter: Omit<LoveLetter, "id" | "createdAt" | "isOpened">) => {
    const created: LoveLetter = {
      ...newLetter,
      id: `letter-${Date.now()}`,
      isOpened: false,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setLetters((prev) => [created, ...prev]);
  };

  const handleToggleReunionItem = (id: string) => {
    setReunionItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleAddReunionItem = (title: string, category: "bucket_list" | "packing" | "booking") => {
    const newItem: ReunionItem = {
      id: `r-${Date.now()}`,
      title,
      category,
      completed: false,
    };
    setReunionItems((prev) => [...prev, newItem]);
  };

  const handleSaveSparkAnswer = (sparkId: string, partnerId: PartnerId, answer: string) => {
    setSparks((prev) =>
      prev.map((s) => {
        if (s.id !== sparkId) return s;
        return partnerId === "partner1"
          ? { ...s, partner1Answer: answer }
          : { ...s, partner2Answer: answer };
      })
    );
  };

  const handleAddSparks = (newSparks: DailySpark[]) => {
    setSparks((prev) => [...newSparks, ...prev]);
  };

  const handleAddDatePlan = (plan: VirtualDatePlan) => {
    setDates((prev) => [plan, ...prev]);
  };

  const handleAddMemory = (memory: Omit<MemoryMoment, "id" | "likes">) => {
    const newMem: MemoryMoment = {
      ...memory,
      id: `mem-${Date.now()}`,
      likes: 1,
    };
    setMemories((prev) => [newMem, ...prev]);
  };

  const handleLikeMemory = (id: string) => {
    setMemories((prev) =>
      prev.map((m) => (m.id === id ? { ...m, likes: m.likes + 1 } : m))
    );
  };

  const handleTriggerInstantTouch = () => {
    setShowPulseOverlay(true);
    playHeartbeatSound(0.6);
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.5 },
      colors: ["#f43f5e", "#fb7185", "#fda4af"],
    });
    setTimeout(() => {
      setShowPulseOverlay(false);
    }, 2400);
  };

  const handleResetData = () => {
    setCouple(INITIAL_COUPLE);
    setLetters(INITIAL_LETTERS);
    setSparks(INITIAL_SPARKS);
    setDates(INITIAL_DATES);
    setMemories(INITIAL_MEMORIES);
    setReunionItems(INITIAL_REUNION_ITEMS);
    localStorage.clear();
  };

  const activePartner = activePartnerId === "partner1" ? couple.partner1 : couple.partner2;
  const otherPartner = activePartnerId === "partner1" ? couple.partner2 : couple.partner1;

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 flex flex-col font-sans selection:bg-rose-100 selection:text-rose-900">
      {/* Full-Screen Romantic Pulse Overlay when touch received/sent */}
      {showPulseOverlay && (
        <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-rose-500/10 backdrop-blur-xs animate-fade-in">
          <div className="text-center">
            <div className="relative inline-flex items-center justify-center">
              <div className="absolute w-48 h-48 rounded-full bg-rose-400/30 animate-ping"></div>
              <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white shadow-2xl animate-pulse">
                <Heart className="w-14 h-14 fill-white" />
              </div>
            </div>
            <p className="mt-4 text-base font-bold text-rose-900 bg-white/90 px-4 py-2 rounded-full border border-rose-200 shadow-md">
              Synchronized Heartbeat Pulse from {activePartner.name} to {otherPartner.name} 💕
            </p>
          </div>
        </div>
      )}

      {/* Persistent Global Header */}
      <Header
        couple={couple}
        activePartnerId={activePartnerId}
        onSwitchPartner={setActivePartnerId}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onSendInstantTouch={handleTriggerInstantTouch}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 mb-6 border-b border-stone-200/80">
          <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl">
            <button
              id="tab-hub"
              onClick={() => setActiveTab("hub")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "hub"
                  ? "bg-white text-rose-600 shadow-xs border border-stone-200"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Connection Hub</span>
            </button>

            <button
              id="tab-letters"
              onClick={() => setActiveTab("letters")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "letters"
                  ? "bg-white text-rose-600 shadow-xs border border-stone-200"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Open When Letters</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-100 text-rose-700 font-bold">
                {letters.filter((l) => !l.isOpened).length}
              </span>
            </button>

            <button
              id="tab-dates"
              onClick={() => setActiveTab("dates")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "dates"
                  ? "bg-white text-rose-600 shadow-xs border border-stone-200"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              <Wine className="w-4 h-4" />
              <span>Virtual Dates</span>
            </button>

            <button
              id="tab-memories"
              onClick={() => setActiveTab("memories")}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === "memories"
                  ? "bg-white text-rose-600 shadow-xs border border-stone-200"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              <Camera className="w-4 h-4" />
              <span>Memory Jar</span>
            </button>
          </div>

          {/* Quick status message banner */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-stone-700 bg-white px-3 py-1.5 rounded-xl border border-stone-200 shadow-2xs">
            <span className="text-base">{otherPartner.avatarEmoji}</span>
            <span>
              <span className="font-semibold text-stone-900">{otherPartner.name}:</span>{" "}
              {otherPartner.customStatusMessage}
            </span>
          </div>
        </div>

        {/* Tab Views */}
        {activeTab === "hub" && (
          <div className="space-y-6">
            {/* Top Grid: Virtual Touch & Heartbeat + Reunion Countdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <VirtualTouchCard
                couple={couple}
                activePartnerId={activePartnerId}
                onUpdateStatus={(status, message) => {
                  setCouple((prev) => ({
                    ...prev,
                    [activePartnerId]: {
                      ...prev[activePartnerId],
                      status,
                      customStatusMessage: message,
                    },
                  }));
                }}
              />

              <ReunionCountdownCard
                couple={couple}
                reunionItems={reunionItems}
                onToggleItem={handleToggleReunionItem}
                onAddItem={handleAddReunionItem}
              />
            </div>

            {/* Middle Grid: Daily Connection Sparks & Open When Quick Peek */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DailySparksCard
                sparks={sparks}
                couple={couple}
                activePartnerId={activePartnerId}
                onSaveAnswer={handleSaveSparkAnswer}
                onAddSparks={handleAddSparks}
              />

              <div className="bg-white rounded-2xl p-5 border border-rose-100 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-stone-900">Sealed Keepsake Letters</h2>
                        <p className="text-xs text-stone-700">Digital envelopes waiting across time zones</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab("letters")}
                      className="text-xs font-semibold text-rose-700 hover:text-rose-800 underline cursor-pointer"
                    >
                      View All ({letters.length})
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {letters.slice(0, 3).map((letter) => (
                      <div
                        key={letter.id}
                        onClick={() => setActiveTab("letters")}
                        className="p-3 rounded-xl bg-stone-50 hover:bg-rose-50/50 border border-stone-200 hover:border-rose-200 transition-all cursor-pointer flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0 shadow-2xs"
                            style={{ backgroundColor: letter.waxColor || "#e11d48" }}
                          >
                            <Heart className="w-3.5 h-3.5 fill-white" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-stone-900 truncate block">
                              {letter.title}
                            </span>
                            <span className="text-[11px] text-stone-600">
                              {letter.openWhenCondition ? `"${letter.openWhenCondition}"` : "Love letter"}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                            letter.isOpened
                              ? "bg-stone-200/70 text-stone-700"
                              : "bg-amber-100 text-amber-800 border border-amber-200"
                          }`}
                        >
                          {letter.isOpened ? "Opened" : "Sealed"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("letters")}
                  className="mt-4 w-full py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-bold transition-colors border border-rose-200 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Draft a New Letter with Gemini Wordsmith</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "letters" && (
          <OpenWhenEnvelopes
            letters={letters}
            couple={couple}
            activePartnerId={activePartnerId}
            onOpenLetter={handleOpenLetter}
            onCreateLetter={handleCreateLetter}
          />
        )}

        {activeTab === "dates" && (
          <VirtualDatePlanner
            dates={dates}
            couple={couple}
            activePartnerId={activePartnerId}
            onAddDatePlan={handleAddDatePlan}
          />
        )}

        {activeTab === "memories" && (
          <MemoryScrapbook
            memories={memories}
            couple={couple}
            activePartnerId={activePartnerId}
            onAddMemory={handleAddMemory}
            onLikeMemory={handleLikeMemory}
          />
        )}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        couple={couple}
        onSave={setCouple}
        onResetData={handleResetData}
      />
    </div>
  );
}
