export type PartnerId = "partner1" | "partner2";

export interface Partner {
  id: PartnerId;
  name: string;
  city: string;
  country: string;
  timezone: string; // e.g. "America/New_York", "Europe/London"
  avatarEmoji: string;
  themeColor: string;
  status: "available" | "busy" | "sleeping" | "missing_you" | "traveling" | "working";
  customStatusMessage: string;
}

export interface CoupleProfile {
  partner1: Partner;
  partner2: Partner;
  relationshipStartDate: string; // YYYY-MM-DD
  nextReunionDate: string; // YYYY-MM-DD
  reunionCity: string;
  distanceMiles: number;
  coupleMotto: string;
}

export interface LoveLetter {
  id: string;
  fromId: PartnerId;
  toId: PartnerId;
  type: "open_when" | "letter" | "poem" | "reassurance";
  title: string;
  openWhenCondition?: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
  romanticQuote?: string;
  virtualSurpriseIdea?: string;
  isOpened: boolean;
  openedAt?: string;
  createdAt: string;
  waxColor: string;
}

export interface TouchPulse {
  id: string;
  fromId: PartnerId;
  type: "heartbeat" | "hug" | "kiss" | "sparkle";
  intensity: number;
  timestamp: number;
  message?: string;
}

export interface DailySpark {
  id: string;
  question: string;
  followUp: string;
  category: "deep" | "future_dreams" | "spicy_and_flirty" | "nostalgia_and_memories" | "funny_hypotheticals";
  partner1Answer?: string;
  partner2Answer?: string;
  date: string;
}

export interface VirtualDatePlan {
  id: string;
  title: string;
  tagline: string;
  vibeEmoji: string;
  prepChecklist: string[];
  timeline: {
    phase: string;
    activity: string;
  }[];
  conversationSpark: string;
  musicMood: string;
  isCustomAi?: boolean;
  createdAt: string;
}

export interface MemoryMoment {
  id: string;
  title: string;
  date: string;
  location: string;
  caption: string;
  category: "first_date" | "trip" | "milestone" | "funny" | "reunion";
  likes: number;
  authorId: PartnerId;
}

export interface ReunionItem {
  id: string;
  title: string;
  category: "bucket_list" | "packing" | "booking";
  completed: boolean;
  notes?: string;
}
