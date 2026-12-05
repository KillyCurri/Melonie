import { CoupleProfile, DailySpark, LoveLetter, MemoryMoment, ReunionItem, VirtualDatePlan } from "../types";

export const INITIAL_COUPLE: CoupleProfile = {
  partner1: {
    id: "partner1",
    name: "Alex",
    city: "New York",
    country: "USA",
    timezone: "America/New_York",
    avatarEmoji: "☕",
    themeColor: "#f43f5e", // Rose
    status: "available",
    customStatusMessage: "Listening to our playlist at the café 🎧",
  },
  partner2: {
    id: "partner2",
    name: "Maya",
    city: "London",
    country: "UK",
    timezone: "Europe/London",
    avatarEmoji: "🌿",
    themeColor: "#8b5cf6", // Violet
    status: "missing_you",
    customStatusMessage: "Just finished work, looking at the moon 🌙",
  },
  relationshipStartDate: "2023-04-14",
  nextReunionDate: "2026-09-18",
  reunionCity: "London (Heathrow Terminal 5)",
  distanceMiles: 3459,
  coupleMotto: "Two cities, one heartbeat.",
};

export const INITIAL_LETTERS: LoveLetter[] = [
  {
    id: "letter-1",
    fromId: "partner1",
    toId: "partner2",
    type: "open_when",
    title: "Open When The Time Difference Gets Too Hard",
    openWhenCondition: "Open when you wake up and I'm still asleep",
    salutation: "My Dearest Maya,",
    paragraphs: [
      "I know how quiet the morning feels when you have big news or just want to tell me about your dream, but my clock is five hours behind.",
      "Just remember that while you are greeting the morning sun, I am dreaming of you under the very same stars. Distance only measures space between bodies, never between souls.",
      "Check your pocket or message thread—I left a voice note recorded right before I closed my eyes.",
    ],
    signOff: "Forever your biggest fan,",
    romanticQuote: "Distance means so little when someone means so much.",
    virtualSurpriseIdea: "Order each other your favorite breakfast pastry through local delivery apps at the same time tomorrow.",
    isOpened: false,
    createdAt: "2026-08-20",
    waxColor: "#e11d48",
  },
  {
    id: "letter-2",
    fromId: "partner2",
    toId: "partner1",
    type: "open_when",
    title: "Open When You Need a Reminder of Why We Do This",
    openWhenCondition: "Open when the countdown feels too slow",
    salutation: "My Sweet Alex,",
    paragraphs: [
      "Whenever the airport goodbyes feel too heavy, close your eyes and remember our walk along Brooklyn Bridge when the rain started.",
      "We aren't enduring this distance for just anyone—we are building a lifetime together. Every single flight, every late-night FaceTime call, and every calendar square crossed off is bringing us to our forever home.",
    ],
    signOff: "Holding your hand across the Atlantic,",
    romanticQuote: "The best things in life are worth waiting for.",
    virtualSurpriseIdea: "Send me your heartbeat pulse on HeartSync right now so I know you're holding this note.",
    isOpened: true,
    openedAt: "2026-08-25",
    createdAt: "2026-08-15",
    waxColor: "#7c3aed",
  },
  {
    id: "letter-3",
    fromId: "partner1",
    toId: "partner2",
    type: "letter",
    title: "A Random Tuesday Love Note",
    salutation: "To My Favorite Human,",
    paragraphs: [
      "Just wanted to pause in the middle of a busy workday to tell you that you are my peaceful place. I caught myself smiling at my screen today just thinking about how you laugh when you're sleepy.",
      "Can't wait for our virtual pasta date this Friday.",
    ],
    signOff: "All my love, always,",
    romanticQuote: "In all the world, there is no heart for me like yours.",
    isOpened: false,
    createdAt: "2026-08-28",
    waxColor: "#db2777",
  },
];

export const INITIAL_SPARKS: DailySpark[] = [
  {
    id: "spark-1",
    question: "What is a small everyday moment of ours that you secretly replay in your mind when you miss me?",
    followUp: "What sensory detail (smell, sound, feeling) stands out the most in that memory?",
    category: "deep",
    partner1Answer: "That quiet Sunday morning when we made pancakes and burned the first one, but danced anyway.",
    partner2Answer: "When you fell asleep on my shoulder during the train ride to Brighton and held onto my jacket sleeve.",
    date: "2026-08-29",
  },
  {
    id: "spark-2",
    question: "If we had 24 hours anywhere in the world tomorrow with zero travel fatigue, what is our itinerary?",
    followUp: "Which meal do we linger over the longest?",
    category: "future_dreams",
    partner1Answer: "A cabin in the Swiss Alps with hot cocoa, wool blankets, and watching snow fall by the fireplace without checking our phones.",
    date: "2026-08-28",
  },
  {
    id: "spark-3",
    question: "What is one little habit of mine that you found quirky at first but now find completely endearing?",
    followUp: "Have you caught yourself doing it when I'm not around?",
    category: "funny_hypotheticals",
    date: "2026-08-27",
  },
];

export const INITIAL_DATES: VirtualDatePlan[] = [
  {
    id: "date-1",
    title: "Two Kitchens, One Trattoria",
    tagline: "Sync your pasta boiling and uncork identical Chiantis over video call.",
    vibeEmoji: "🍝",
    prepChecklist: [
      "Both buy fresh rigatoni, heavy cream, garlic, and vodka or marinara",
      "Chill matching wine or sparkling water",
      "Prop phone or laptop at eye-level on counter",
      "Dim kitchen lights and light a warm candle",
    ],
    timeline: [
      { phase: "7:00 PM: The Welcome Toast", activity: "Uncork wine, show each other your ingredients, and turn on the Italian Jazz playlist." },
      { phase: "7:15 PM: Synchronized Cooking", activity: "Cook the sauce step-by-step together. Taste test on camera simultaneously!" },
      { phase: "7:50 PM: Candlelit Dinner & Sparks", activity: "Sit down at set tables and answer 3 deep connection questions." },
      { phase: "8:30 PM: Dessert & Slow Dance", activity: "Put in AirPods, play our song, and slow dance in our living rooms." },
    ],
    conversationSpark: "If you could freeze one 5-minute memory from our time together, which would you preserve in amber?",
    musicMood: "Warm Italian vinyl jazz & acoustic guitar",
    createdAt: "2026-08-24",
  },
  {
    id: "date-2",
    title: "Stargazing & Dream Journaling",
    tagline: "Wrap in blankets and gaze at the celestial canopy while sharing future blueprints.",
    vibeEmoji: "✨",
    prepChecklist: [
      "Grab cozy blankets and hot tea / hot chocolate",
      "Download a sky map app (like SkyView or Stellarium)",
      "Prepare a notebook with 3 dreams for our future home",
    ],
    timeline: [
      { phase: "Step 1: Setting the Night", activity: "Step onto balcony or sit by open window with low lights." },
      { phase: "Step 2: Shared Constellation Hunt", activity: "Find the North Star or Moon together across our coordinates." },
      { phase: "Step 3: Our Blueprint", activity: "Describe room-by-room what our future shared kitchen and garden will look like." },
    ],
    conversationSpark: "What is something you're looking forward to doing for me when we don't have to pack a suitcase anymore?",
    musicMood: "Lo-fi ambient chillhop & soft piano",
    createdAt: "2026-08-20",
  },
];

export const INITIAL_MEMORIES: MemoryMoment[] = [
  {
    id: "mem-1",
    title: "Central Park Golden Hour",
    date: "2024-10-12",
    location: "New York City",
    caption: "The leaves were amber, and we walked until our feet hurt just talking about our favorite books.",
    category: "trip",
    likes: 8,
    authorId: "partner1",
  },
  {
    id: "mem-2",
    title: "Our First Airport Pickup",
    date: "2023-07-22",
    location: "London Heathrow",
    caption: "Running through the international arrivals gate with the handwritten sign. Best hug of my life.",
    category: "reunion",
    likes: 12,
    authorId: "partner2",
  },
  {
    id: "mem-3",
    title: "The Rainy Coffee Run",
    date: "2025-03-04",
    location: "SoHo, NY",
    caption: "Sharing one tiny umbrella and getting completely soaked, laughing all the way into the warm bakery.",
    category: "funny",
    likes: 5,
    authorId: "partner1",
  },
];

export const INITIAL_REUNION_ITEMS: ReunionItem[] = [
  { id: "r1", title: "Longest hug at Terminal 5 Arrivals", category: "bucket_list", completed: false },
  { id: "r2", title: "Get fresh pastries at our favorite bakery in Covent Garden", category: "bucket_list", completed: false },
  { id: "r3", title: "Pack the handwritten letters to read together", category: "packing", completed: true },
  { id: "r4", title: "Double check passport validity & adapter plugs", category: "packing", completed: true },
  { id: "r5", title: "Late night movie marathon without FaceTime lag", category: "bucket_list", completed: false },
];

export function getLocalData<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(`heartsync_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function setLocalData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`heartsync_${key}`, JSON.stringify(value));
  } catch {
    // fallback
  }
}

/**
 * Calculates current time in a given IANA timezone
 */
export function getTimeInTimezone(timezone: string): {
  timeStr: string;
  hour: number;
  minute: number;
  dateStr: string;
  isDaytime: boolean;
} {
  try {
    const now = new Date();
    const timeFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const hourFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "numeric",
      hour12: false,
    });
    const dateFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      weekday: "short",
      month: "short",
      day: "numeric",
    });

    const timeStr = timeFormatter.format(now);
    const hour = parseInt(hourFormatter.format(now), 10);
    const dateStr = dateFormatter.format(now);
    const isDaytime = hour >= 6 && hour < 20;

    return {
      timeStr,
      hour,
      minute: now.getMinutes(),
      dateStr,
      isDaytime,
    };
  } catch {
    return {
      timeStr: "--:--",
      hour: 12,
      minute: 0,
      dateStr: "Today",
      isDaytime: true,
    };
  }
}

/**
 * Calculates timezone offset difference in hours
 */
export function getTimeDifference(tz1: string, tz2: string): number {
  try {
    const now = new Date();
    const date1 = new Date(now.toLocaleString("en-US", { timeZone: tz1 }));
    const date2 = new Date(now.toLocaleString("en-US", { timeZone: tz2 }));
    const diffHours = (date2.getTime() - date1.getTime()) / (1000 * 60 * 60);
    return Math.round(diffHours * 10) / 10;
  } catch {
    return 0;
  }
}

/**
 * Days between two dates
 */
export function getDaysTogether(startDateStr: string): number {
  try {
    const start = new Date(startDateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  } catch {
    return 1;
  }
}

/**
 * Countdown to reunion date
 */
export function getReunionCountdown(reunionDateStr: string): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  totalHours: number;
} {
  try {
    const target = new Date(`${reunionDateStr}T12:00:00`);
    const now = new Date();
    const diffMs = target.getTime() - now.getTime();

    if (diffMs <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true, totalHours: 0 };
    }

    const seconds = Math.floor((diffMs / 1000) % 60);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

    return { days, hours, minutes, seconds, isPast: false, totalHours };
  } catch {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false, totalHours: 0 };
  }
}
