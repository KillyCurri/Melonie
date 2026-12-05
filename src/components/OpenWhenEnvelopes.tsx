import React, { useState } from "react";
import { CoupleProfile, LoveLetter, PartnerId } from "../types";
import { playChimeSound } from "../utils/audio";
import { Mail, Heart, Sparkles, Lock, Unlock, Feather, Plus, Eye, CheckCircle2, Gift } from "lucide-react";
import confetti from "canvas-confetti";

interface OpenWhenEnvelopesProps {
  letters: LoveLetter[];
  couple: CoupleProfile;
  activePartnerId: PartnerId;
  onOpenLetter: (letterId: string) => void;
  onCreateLetter: (letter: Omit<LoveLetter, "id" | "createdAt" | "isOpened">) => void;
}

export const OpenWhenEnvelopes: React.FC<OpenWhenEnvelopesProps> = ({
  letters,
  couple,
  activePartnerId,
  onOpenLetter,
  onCreateLetter,
}) => {
  const [selectedLetter, setSelectedLetter] = useState<LoveLetter | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filter, setFilter] = useState<"all" | "unopened" | "opened">("all");

  // Form state for creating/generating letter
  const [letterType, setLetterType] = useState<"open_when" | "letter" | "poem" | "reassurance">("open_when");
  const [title, setTitle] = useState("");
  const [openWhenCondition, setOpenWhenCondition] = useState("");
  const [salutation, setSalutation] = useState("My Dearest,");
  const [bodyText, setBodyText] = useState("");
  const [signOff, setSignOff] = useState("Forever and always,");
  const [waxColor, setWaxColor] = useState("#e11d48");
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiTone, setAiTone] = useState("deeply romantic and vulnerable");
  const [specialMemories, setSpecialMemories] = useState("");

  const activePartner = activePartnerId === "partner1" ? couple.partner1 : couple.partner2;
  const receiverPartner = activePartnerId === "partner1" ? couple.partner2 : couple.partner1;

  const handleSelectLetter = (letter: LoveLetter) => {
    setSelectedLetter(letter);
    if (!letter.isOpened) {
      onOpenLetter(letter.id);
      playChimeSound();
      confetti({
        particleCount: 35,
        spread: 70,
        origin: { y: 0.6 },
        colors: [letter.waxColor, "#f43f5e", "#fda4af"],
      });
    }
  };

  const handleGenerateLetterWithAi = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch("/api/ai/love-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          letterType,
          tone: aiTone,
          senderName: activePartner.name,
          receiverName: receiverPartner.name,
          topicOrReason: openWhenCondition || title || "When the distance feels too hard",
          specialMemories: specialMemories,
          distanceInfo: `${couple.distanceMiles} miles between ${activePartner.city} and ${receiverPartner.city}`,
        }),
      });

      const data = await res.json();
      if (data.success && data.data) {
        const d = data.data;
        setTitle(d.title || title || "Open When You Need Me Most");
        setSalutation(d.salutation || `Dearest ${receiverPartner.name},`);
        setBodyText(d.paragraphs ? d.paragraphs.join("\n\n") : "");
        setSignOff(d.signOff || "Forever yours,");
      }
    } catch (err) {
      console.error("AI Generation failed:", err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSaveLetter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !bodyText.trim()) return;

    const paragraphs = bodyText
      .split("\n\n")
      .map((p) => p.trim())
      .filter(Boolean);

    onCreateLetter({
      fromId: activePartnerId,
      toId: activePartnerId === "partner1" ? "partner2" : "partner1",
      type: letterType,
      title: title.trim(),
      openWhenCondition: openWhenCondition.trim() || undefined,
      salutation: salutation.trim(),
      paragraphs,
      signOff: signOff.trim(),
      waxColor,
    });

    // Reset and close
    setTitle("");
    setOpenWhenCondition("");
    setBodyText("");
    setSpecialMemories("");
    setShowCreateModal(false);
    confetti({ particleCount: 30, spread: 50 });
  };

  const filteredLetters = letters.filter((l) => {
    if (filter === "unopened") return !l.isOpened;
    if (filter === "opened") return l.isOpened;
    return true;
  });

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-xs">
      {/* Header & Controls */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-stone-100 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-stone-900">Open When... Digital Envelopes</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-semibold">
                {letters.length} Sealed Letters
              </span>
            </div>
            <p className="text-xs text-stone-700">
              Timeless love notes waiting for the right moment across the distance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Filter */}
          <div className="flex items-center bg-stone-100 p-1 rounded-lg text-xs font-medium">
            <button
              onClick={() => setFilter("all")}
              className={`px-2.5 py-1 rounded-md transition-all ${
                filter === "all" ? "bg-white text-stone-900 shadow-2xs font-semibold" : "text-stone-700 hover:text-stone-900"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("unopened")}
              className={`px-2.5 py-1 rounded-md transition-all ${
                filter === "unopened" ? "bg-white text-rose-600 shadow-2xs font-semibold" : "text-stone-700 hover:text-stone-900"
              }`}
            >
              Unopened ({letters.filter((l) => !l.isOpened).length})
            </button>
            <button
              onClick={() => setFilter("opened")}
              className={`px-2.5 py-1 rounded-md transition-all ${
                filter === "opened" ? "bg-white text-stone-900 shadow-2xs font-semibold" : "text-stone-700 hover:text-stone-900"
              }`}
            >
              Opened
            </button>
          </div>

          {/* Write Letter Button */}
          <button
            id="write-letter-open-btn"
            onClick={() => {
              setTitle("");
              setOpenWhenCondition("");
              setBodyText("");
              setShowCreateModal(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
          >
            <Feather className="w-4 h-4" />
            <span>Write a Sealed Letter</span>
          </button>
        </div>
      </div>

      {/* Envelopes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLetters.map((letter) => {
          const fromPartner = letter.fromId === "partner1" ? couple.partner1 : couple.partner2;
          const toPartner = letter.toId === "partner1" ? couple.partner1 : couple.partner2;

          return (
            <div
              key={letter.id}
              onClick={() => handleSelectLetter(letter)}
              className={`group relative rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between ${
                letter.isOpened
                  ? "bg-stone-50/70 border-stone-200 hover:border-stone-300 hover:bg-stone-50"
                  : "bg-gradient-to-b from-amber-50/40 to-stone-50/60 border-amber-200/80 hover:border-amber-400 hover:shadow-md hover:-translate-y-0.5"
              }`}
            >
              {/* Envelope flap aesthetic header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5 text-xs text-stone-700">
                    <span>{fromPartner.avatarEmoji}</span>
                    <span className="font-semibold text-stone-700">{fromPartner.name}</span>
                    <span>→</span>
                    <span>{toPartner.avatarEmoji}</span>
                    <span className="font-semibold text-stone-700">{toPartner.name}</span>
                  </div>

                  {letter.isOpened ? (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-stone-200/70 text-stone-600 font-medium flex items-center gap-1">
                      <Unlock className="w-3 h-3" />
                      Opened
                    </span>
                  ) : (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold flex items-center gap-1 border border-amber-200">
                      <Lock className="w-3 h-3" />
                      Sealed
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-sm font-bold text-stone-900 group-hover:text-rose-600 transition-colors leading-snug line-clamp-2">
                  {letter.title}
                </h3>

                {letter.openWhenCondition && (
                  <p className="text-xs text-stone-700 font-serif italic mt-1 line-clamp-1">
                    "{letter.openWhenCondition}"
                  </p>
                )}
              </div>

              {/* Wax Seal & Footer */}
              <div className="mt-4 pt-3 border-t border-stone-200/60 flex items-center justify-between">
                <span className="text-[11px] text-stone-600">{letter.createdAt}</span>

                {/* Wax Seal Icon */}
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-xs transition-transform group-hover:scale-110"
                  style={{ backgroundColor: letter.waxColor || "#e11d48" }}
                  title="Wax Seal"
                >
                  <Heart className="w-4 h-4 fill-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Letter Reading Modal */}
      {selectedLetter && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#fcfaf7] border border-amber-200/90 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-stone-800">
            {/* Close button */}
            <button
              onClick={() => setSelectedLetter(null)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>

            {/* Letter Header */}
            <div className="text-center pb-5 border-b border-amber-200/60 mb-6">
              <div
                className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center text-white shadow-md"
                style={{ backgroundColor: selectedLetter.waxColor || "#e11d48" }}
              >
                <Heart className="w-6 h-6 fill-white" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 font-serif tracking-tight">
                {selectedLetter.title}
              </h3>
              {selectedLetter.openWhenCondition && (
                <p className="text-xs text-amber-900/80 font-serif italic mt-1">
                  Condition: {selectedLetter.openWhenCondition}
                </p>
              )}
              <span className="text-[11px] text-stone-600 block mt-2">
                Written on {selectedLetter.createdAt} by{" "}
                {selectedLetter.fromId === "partner1" ? couple.partner1.name : couple.partner2.name}
              </span>
            </div>

            {/* Letter Body */}
            <div className="space-y-4 font-serif text-sm sm:text-base leading-relaxed text-stone-800 px-2 sm:px-4">
              <p className="font-semibold text-rose-900">{selectedLetter.salutation}</p>
              {selectedLetter.paragraphs.map((para, idx) => (
                <p key={idx} className="indent-4 leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-4 text-right">
                <p className="font-semibold italic text-stone-800">{selectedLetter.signOff}</p>
                <p className="font-bold text-stone-900">
                  {selectedLetter.fromId === "partner1" ? couple.partner1.name : couple.partner2.name}
                </p>
              </div>
            </div>

            {/* Romantic Quote or Virtual Surprise */}
            {(selectedLetter.romanticQuote || selectedLetter.virtualSurpriseIdea) && (
              <div className="mt-8 pt-5 border-t border-amber-200/70 space-y-3">
                {selectedLetter.romanticQuote && (
                  <div className="p-3 bg-amber-50/80 rounded-xl text-xs font-serif italic text-amber-900 text-center border border-amber-200/60">
                    "{selectedLetter.romanticQuote}"
                  </div>
                )}
                {selectedLetter.virtualSurpriseIdea && (
                  <div className="p-3 bg-rose-50/80 rounded-xl text-xs text-rose-900 flex items-start gap-2 border border-rose-200/60">
                    <Gift className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block mb-0.5">Sweet Gesture to pair with this letter:</span>
                      <span>{selectedLetter.virtualSurpriseIdea}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setSelectedLetter(null)}
              className="mt-6 w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition-colors"
            >
              Keep in My Keepsake Box 💕
            </button>
          </div>
        </div>
      )}

      {/* Write Letter / AI Wordsmith Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <Feather className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900">Write a Sealed Letter</h3>
                  <p className="text-xs text-stone-700">
                    From <span className="font-semibold text-stone-700">{activePartner.name}</span> to{" "}
                    <span className="font-semibold text-stone-700">{receiverPartner.name}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* AI Assistant Banner */}
            <div className="p-4 bg-gradient-to-r from-rose-50 via-pink-50 to-purple-50 rounded-2xl border border-rose-100 mb-5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-900">
                  <Sparkles className="w-4 h-4 text-rose-500" />
                  <span>Gemini AI Love Wordsmith</span>
                </div>
                <button
                  type="button"
                  id="generate-love-letter-btn"
                  onClick={handleGenerateLetterWithAi}
                  disabled={isGeneratingAi}
                  className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-colors flex items-center gap-1 shadow-2xs cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>{isGeneratingAi ? "Composing with Gemini..." : "Draft with AI ✨"}</span>
                </button>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed mb-3">
                Need inspiration? Choose a tone or mention an inside joke, and Gemini will craft an authentic, touching draft you can edit.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">Tone & Atmosphere</label>
                  <select
                    value={aiTone}
                    onChange={(e) => setAiTone(e.target.value)}
                    className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400"
                  >
                    <option value="deeply romantic, vulnerable, and reassuring">Deeply Romantic & Vulnerable</option>
                    <option value="playful, witty, and sweet with cute banter">Playful & Sweet with Banter</option>
                    <option value="nostalgic and poetic, reminiscing favorite memories">Poetic & Nostalgic</option>
                    <option value="comforting and encouraging for tough long-distance days">Comforting for Hard Days</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">Inside memories or cues (Optional)</label>
                  <input
                    type="text"
                    value={specialMemories}
                    onChange={(e) => setSpecialMemories(e.target.value)}
                    placeholder="e.g. airport hugs, our pasta date, stargazing"
                    className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400"
                  />
                </div>
              </div>
            </div>

            {/* Letter Form */}
            <form onSubmit={handleSaveLetter} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Letter Type</label>
                  <select
                    value={letterType}
                    onChange={(e) => setLetterType(e.target.value as any)}
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  >
                    <option value="open_when">Open When... Sealed Envelope</option>
                    <option value="letter">Everyday Sweet Love Letter</option>
                    <option value="poem">Romantic Poem</option>
                    <option value="reassurance">Reassurance & Comfort Note</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Wax Seal Stamp Color</label>
                  <div className="flex items-center gap-2 pt-1">
                    {[
                      { hex: "#e11d48", label: "Ruby Rose" },
                      { hex: "#7c3aed", label: "Royal Violet" },
                      { hex: "#d97706", label: "Vintage Amber" },
                      { hex: "#059669", label: "Emerald" },
                      { hex: "#1e293b", label: "Midnight Slate" },
                    ].map((c) => (
                      <button
                        type="button"
                        key={c.hex}
                        onClick={() => setWaxColor(c.hex)}
                        className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                          waxColor === c.hex ? "scale-125 ring-2 ring-offset-2 ring-stone-900" : "opacity-80 hover:opacity-100"
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.label}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Letter Title / Envelope Label</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Open When You Can't Sleep / To The One Across The Ocean"
                  required
                  className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white focus:ring-1 focus:ring-rose-400"
                />
              </div>

              {letterType === "open_when" && (
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Open Condition</label>
                  <input
                    type="text"
                    value={openWhenCondition}
                    onChange={(e) => setOpenWhenCondition(e.target.value)}
                    placeholder="e.g. Open when you feel lonely at 2 AM or before boarding your flight"
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Salutation</label>
                  <input
                    type="text"
                    value={salutation}
                    onChange={(e) => setSalutation(e.target.value)}
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Sign-Off</label>
                  <input
                    type="text"
                    value={signOff}
                    onChange={(e) => setSignOff(e.target.value)}
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Letter Body</label>
                <textarea
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  rows={6}
                  placeholder="Pour your heart out here... Separate paragraphs with a blank line."
                  required
                  className="w-full text-xs font-serif bg-stone-50 border border-stone-200 rounded-xl p-3 focus:bg-white focus:ring-1 focus:ring-rose-400 leading-relaxed text-stone-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  Seal Envelope & Save 💌
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
