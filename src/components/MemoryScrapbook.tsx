import React, { useState } from "react";
import { CoupleProfile, MemoryMoment, PartnerId } from "../types";
import { Camera, Heart, MapPin, Calendar, Plus, Tag } from "lucide-react";
import confetti from "canvas-confetti";

interface MemoryScrapbookProps {
  memories: MemoryMoment[];
  couple: CoupleProfile;
  activePartnerId: PartnerId;
  onAddMemory: (memory: Omit<MemoryMoment, "id" | "likes">) => void;
  onLikeMemory: (id: string) => void;
}

export const MemoryScrapbook: React.FC<MemoryScrapbookProps> = ({
  memories,
  couple,
  activePartnerId,
  onAddMemory,
  onLikeMemory,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Form states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [location, setLocation] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState<MemoryMoment["category"]>("trip");

  const handleSaveMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !caption.trim()) return;

    onAddMemory({
      title: title.trim(),
      date,
      location: location.trim() || "Our Special Spot",
      caption: caption.trim(),
      category,
      authorId: activePartnerId,
    });

    setTitle("");
    setCaption("");
    setLocation("");
    setShowAddModal(false);
    confetti({ particleCount: 30, spread: 50 });
  };

  const filteredMemories = memories.filter((m) =>
    selectedCategory === "all" ? true : m.category === selectedCategory
  );

  const categoryLabels: Record<string, string> = {
    all: "All Memories",
    reunion: "Airport & Reunions ✈️",
    trip: "Adventures & Trips 🗺️",
    milestone: "Milestones & Anniversaries 💍",
    first_date: "First Dates & Roots 🌱",
    funny: "Funny & Quirky 📸",
  };

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-4 border-b border-stone-100 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-stone-900">Our Shared Memory Jar</h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-semibold border border-pink-200">
                {memories.length} Keepsakes
              </span>
            </div>
            <p className="text-xs text-stone-700">
              The little and big moments proving love bridges any distance
            </p>
          </div>
        </div>

        <button
          id="add-memory-open-btn"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Keepsake</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-5 text-xs">
        {Object.entries(categoryLabels).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key)}
            className={`px-3 py-1 rounded-full whitespace-nowrap border transition-colors cursor-pointer ${
              selectedCategory === key
                ? "bg-pink-600 text-white border-pink-600 font-semibold shadow-2xs"
                : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Memories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMemories.map((mem) => {
          const author = mem.authorId === "partner1" ? couple.partner1 : couple.partner2;

          return (
            <div
              key={mem.id}
              className="bg-[#faf9f6] border border-stone-200/90 rounded-2xl p-4 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <div>
                {/* Polaroid pin aesthetic */}
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-stone-200 text-stone-700 uppercase tracking-wider">
                    {mem.category.replace("_", " ")}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-stone-600">
                    <span>{author.avatarEmoji}</span>
                    <span>{author.name}</span>
                  </div>
                </div>

                <h3 className="font-bold text-stone-900 text-sm mb-1">{mem.title}</h3>

                <p className="text-xs text-stone-700 font-serif leading-relaxed italic mb-3">
                  "{mem.caption}"
                </p>
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-pink-500" />
                  <span className="text-[11px] truncate max-w-[120px]">{mem.location}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px]">{mem.date}</span>
                  <button
                    onClick={() => onLikeMemory(mem.id)}
                    className="flex items-center gap-1 text-rose-600 hover:text-rose-700 font-semibold px-2 py-0.5 rounded-full bg-rose-50 border border-rose-100 hover:bg-rose-100 transition-colors cursor-pointer"
                  >
                    <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                    <span>{mem.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Memory Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-600 flex items-center justify-center">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-stone-900">Add Couple Keepsake</h3>
                  <p className="text-xs text-stone-700">Preserve a moment in your memory jar</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMemory} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Moment Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Midnight Ice Cream Run in Brooklyn"
                  required
                  className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white focus:ring-1 focus:ring-pink-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                  >
                    <option value="reunion">Airport & Reunion ✈️</option>
                    <option value="trip">Trip & Adventure 🗺️</option>
                    <option value="milestone">Milestone 💍</option>
                    <option value="first_date">First Date 🌱</option>
                    <option value="funny">Funny Memory 📸</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Location / Place</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Covent Garden, London"
                  className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1">Memory Story / Note</label>
                <textarea
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={3}
                  placeholder="What happened and why does this memory make you smile?"
                  required
                  className="w-full text-xs bg-stone-50 border border-stone-200 rounded-xl p-2.5 focus:bg-white focus:ring-1 focus:ring-pink-400 font-serif"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  Drop into Memory Jar ✨
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
