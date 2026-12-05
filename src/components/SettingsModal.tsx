import React, { useState } from "react";
import { CoupleProfile } from "../types";
import { Settings, Heart, Globe, Calendar, MapPin, Sparkles, RefreshCw } from "lucide-react";
import { INITIAL_COUPLE } from "../utils/storage";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  couple: CoupleProfile;
  onSave: (updated: CoupleProfile) => void;
  onResetData: () => void;
}

const COMMON_TIMEZONES = [
  { label: "New York (EDT/EST, UTC-4/-5)", value: "America/New_York" },
  { label: "Los Angeles (PDT/PST, UTC-7/-8)", value: "America/Los_Angeles" },
  { label: "Chicago (CDT/CST, UTC-5/-6)", value: "America/Chicago" },
  { label: "London (BST/GMT, UTC+1/+0)", value: "Europe/London" },
  { label: "Paris / Berlin (CEST/CET, UTC+2/+1)", value: "Europe/Paris" },
  { label: "Tokyo (JST, UTC+9)", value: "Asia/Tokyo" },
  { label: "Sydney (AEST/AEDT, UTC+10/+11)", value: "Australia/Sydney" },
  { label: "Singapore (SGT, UTC+8)", value: "Asia/Singapore" },
  { label: "Dubai (GST, UTC+4)", value: "Asia/Dubai" },
  { label: "São Paulo (BRT, UTC-3)", value: "America/Sao_Paulo" },
  { label: "Toronto (EDT/EST, UTC-4/-5)", value: "America/Toronto" },
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  couple,
  onSave,
  onResetData,
}) => {
  const [formData, setFormData] = useState<CoupleProfile>(couple);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-stone-900">Couple & Timezone Settings</h3>
              <p className="text-xs text-stone-700">Customize both partners, locations, and milestones</p>
            </div>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 text-sm font-bold p-1">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Partner 1 & Partner 2 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Partner 1 */}
            <div className="p-4 bg-rose-50/40 rounded-2xl border border-rose-100 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-900">
                <span className="text-lg">{formData.partner1.avatarEmoji}</span>
                <span>Partner 1 Profile</span>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Name</label>
                <input
                  type="text"
                  value={formData.partner1.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      partner1: { ...formData.partner1, name: e.target.value },
                    })
                  }
                  required
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">City</label>
                  <input
                    type="text"
                    value={formData.partner1.city}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        partner1: { ...formData.partner1, city: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">Emoji Avatar</label>
                  <input
                    type="text"
                    value={formData.partner1.avatarEmoji}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        partner1: { ...formData.partner1, avatarEmoji: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2 text-center"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Timezone</label>
                <select
                  value={formData.partner1.timezone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      partner1: { ...formData.partner1, timezone: e.target.value },
                    })
                  }
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                >
                  {COMMON_TIMEZONES.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Partner 2 */}
            <div className="p-4 bg-purple-50/40 rounded-2xl border border-purple-100 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-900">
                <span className="text-lg">{formData.partner2.avatarEmoji}</span>
                <span>Partner 2 Profile</span>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Name</label>
                <input
                  type="text"
                  value={formData.partner2.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      partner2: { ...formData.partner2, name: e.target.value },
                    })
                  }
                  required
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2 focus:ring-1 focus:ring-purple-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">City</label>
                  <input
                    type="text"
                    value={formData.partner2.city}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        partner2: { ...formData.partner2, city: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-stone-700 block mb-1">Emoji Avatar</label>
                  <input
                    type="text"
                    value={formData.partner2.avatarEmoji}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        partner2: { ...formData.partner2, avatarEmoji: e.target.value },
                      })
                    }
                    className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2 text-center"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Timezone</label>
                <select
                  value={formData.partner2.timezone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      partner2: { ...formData.partner2, timezone: e.target.value },
                    })
                  }
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                >
                  {COMMON_TIMEZONES.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Relationship Milestones */}
          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider">
              Distance & Reunion Milestones
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Anniversary Date</label>
                <input
                  type="date"
                  value={formData.relationshipStartDate}
                  onChange={(e) =>
                    setFormData({ ...formData, relationshipStartDate: e.target.value })
                  }
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Next Reunion Date</label>
                <input
                  type="date"
                  value={formData.nextReunionDate}
                  onChange={(e) =>
                    setFormData({ ...formData, nextReunionDate: e.target.value })
                  }
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Distance (Miles)</label>
                <input
                  type="number"
                  value={formData.distanceMiles}
                  onChange={(e) =>
                    setFormData({ ...formData, distanceMiles: parseInt(e.target.value, 10) || 0 })
                  }
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Reunion Destination / Airport</label>
                <input
                  type="text"
                  value={formData.reunionCity}
                  onChange={(e) =>
                    setFormData({ ...formData, reunionCity: e.target.value })
                  }
                  placeholder="e.g. London Heathrow (Terminal 5)"
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-stone-700 block mb-1">Couple Motto</label>
                <input
                  type="text"
                  value={formData.coupleMotto}
                  onChange={(e) =>
                    setFormData({ ...formData, coupleMotto: e.target.value })
                  }
                  placeholder="e.g. Two cities, one heartbeat."
                  className="w-full text-xs bg-white border border-stone-200 rounded-lg p-2"
                />
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-3 border-t border-stone-100">
            <button
              type="button"
              onClick={() => {
                if (confirm("Reset all couple settings to default sample data?")) {
                  onResetData();
                  onClose();
                }
              }}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Sample Data</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Save Settings ✨
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
