import React, { useEffect, useState } from "react";
import { CoupleProfile, PartnerId } from "../types";
import { getTimeDifference, getTimeInTimezone, getDaysTogether } from "../utils/storage";
import { Heart, Sun, Moon, MapPin, Clock, ArrowRightLeft, Settings, Sparkles } from "lucide-react";

interface HeaderProps {
  couple: CoupleProfile;
  activePartnerId: PartnerId;
  onSwitchPartner: (id: PartnerId) => void;
  onOpenSettings: () => void;
  onSendInstantTouch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  couple,
  activePartnerId,
  onSwitchPartner,
  onOpenSettings,
  onSendInstantTouch,
}) => {
  const [time1, setTime1] = useState(getTimeInTimezone(couple.partner1.timezone));
  const [time2, setTime2] = useState(getTimeInTimezone(couple.partner2.timezone));

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime1(getTimeInTimezone(couple.partner1.timezone));
      setTime2(getTimeInTimezone(couple.partner2.timezone));
    }, 1000);
    return () => clearInterval(timer);
  }, [couple.partner1.timezone, couple.partner2.timezone]);

  const timeDiff = getTimeDifference(couple.partner1.timezone, couple.partner2.timezone);
  const daysTogether = getDaysTogether(couple.relationshipStartDate);
  const activePartner = activePartnerId === "partner1" ? couple.partner1 : couple.partner2;
  const otherPartner = activePartnerId === "partner1" ? couple.partner2 : couple.partner1;

  const timeDiffText =
    timeDiff === 0
      ? "In the exact same time zone ✨"
      : timeDiff > 0
      ? `${couple.partner2.name} is ${Math.abs(timeDiff)}h ahead of ${couple.partner1.name}`
      : `${couple.partner2.name} is ${Math.abs(timeDiff)}h behind ${couple.partner1.name}`;

  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-rose-100 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        {/* Top bar: Brand & Controls */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {/* Logo & Motto */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-500/20">
              <Heart className="w-5 h-5 fill-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-stone-900 tracking-tight">HeartSync</h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-medium border border-rose-200">
                  {daysTogether} Days in Love
                </span>
              </div>
              <p className="text-xs text-stone-700 hidden sm:block">
                {couple.coupleMotto || "Two cities, one synchronized heartbeat."}
              </p>
            </div>
          </div>

          {/* Quick Actions & Partner Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Instant Touch Trigger */}
            <button
              id="instant-pulse-btn"
              onClick={onSendInstantTouch}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 font-medium text-xs sm:text-sm border border-rose-200 transition-colors shadow-2xs cursor-pointer"
              title="Send an instant heartbeat pulse"
            >
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              <span className="hidden xs:inline">Send Pulse</span>
            </button>

            {/* Active Partner Toggle */}
            <div className="flex items-center bg-stone-100 p-1 rounded-lg border border-stone-200">
              <button
                id="partner-switch-p1"
                onClick={() => onSwitchPartner("partner1")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  activePartnerId === "partner1"
                    ? "bg-white text-stone-900 shadow-xs border border-stone-200"
                    : "text-stone-700 hover:text-stone-900"
                }`}
              >
                <span>{couple.partner1.avatarEmoji}</span>
                <span>{couple.partner1.name}</span>
              </button>
              <button
                id="partner-switch-p2"
                onClick={() => onSwitchPartner("partner2")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  activePartnerId === "partner2"
                    ? "bg-white text-stone-900 shadow-xs border border-stone-200"
                    : "text-stone-700 hover:text-stone-900"
                }`}
              >
                <span>{couple.partner2.avatarEmoji}</span>
                <span>{couple.partner2.name}</span>
              </button>
            </div>

            {/* Settings Button */}
            <button
              id="settings-modal-open-btn"
              onClick={onOpenSettings}
              className="p-2 rounded-lg text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              title="Couple settings & timezones"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Dual Live Clocks & Timezone Bridge */}
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 items-center bg-stone-50/80 rounded-xl p-2.5 border border-stone-200/70">
          {/* Partner 1 Clock */}
          <div
            className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
              activePartnerId === "partner1"
                ? "bg-white border-rose-200 shadow-2xs"
                : "bg-white/60 border-stone-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{couple.partner1.avatarEmoji}</span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm text-stone-900">{couple.partner1.name}</span>
                  {activePartnerId === "partner1" && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-rose-100 text-rose-700 font-medium">You</span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-stone-700">
                  <MapPin className="w-3 h-3 text-stone-600" />
                  <span>{couple.partner1.city}, {couple.partner1.country}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 text-stone-900 font-mono font-bold text-sm">
                {time1.isDaytime ? (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                )}
                <span>{time1.timeStr}</span>
              </div>
              <span className="text-[11px] text-stone-600">{time1.dateStr}</span>
            </div>
          </div>

          {/* Timezone Gap / Distance Ribbon */}
          <div className="hidden lg:flex flex-col items-center justify-center px-2 py-1 text-center">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-600">
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              <span>{couple.distanceMiles.toLocaleString()} Miles Apart</span>
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <span className="text-[11px] text-stone-700 font-medium mt-0.5 flex items-center gap-1">
              <Clock className="w-3 h-3 text-stone-600" />
              {timeDiffText}
            </span>
          </div>

          {/* Partner 2 Clock */}
          <div
            className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
              activePartnerId === "partner2"
                ? "bg-white border-purple-200 shadow-2xs"
                : "bg-white/60 border-stone-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{couple.partner2.avatarEmoji}</span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm text-stone-900">{couple.partner2.name}</span>
                  {activePartnerId === "partner2" && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-100 text-purple-700 font-medium">You</span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-stone-700">
                  <MapPin className="w-3 h-3 text-stone-600" />
                  <span>{couple.partner2.city}, {couple.partner2.country}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 text-stone-900 font-mono font-bold text-sm">
                {time2.isDaytime ? (
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                ) : (
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                )}
                <span>{time2.timeStr}</span>
              </div>
              <span className="text-[11px] text-stone-600">{time2.dateStr}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
