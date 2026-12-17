export interface SalonStatus {
  isOpen: boolean;
  todayHours: string;
  label: string;
}

const SAST = "Africa/Johannesburg";

interface DayRule {
  openMinutes: number;
  closeMinutes: number;
  closed: boolean;
}

const HOURS: Record<number, DayRule> = {
  1: { openMinutes: 8 * 60 + 30, closeMinutes: 17 * 60 + 30, closed: false },
  2: { openMinutes: 8 * 60 + 30, closeMinutes: 17 * 60 + 30, closed: false },
  3: { openMinutes: 8 * 60 + 30, closeMinutes: 17 * 60 + 30, closed: false },
  4: { openMinutes: 8 * 60 + 30, closeMinutes: 17 * 60 + 30, closed: false },
  5: { openMinutes: 8 * 60 + 30, closeMinutes: 18 * 60, closed: false },
  6: { openMinutes: 8 * 60, closeMinutes: 16 * 60, closed: false },
  0: { openMinutes: 0, closeMinutes: 0, closed: true },
};

const DAY_LABELS: Record<number, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

function minutesToHM(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}:${m.toString().padStart(2, "0")}`;
}

export function getSalonStatus(): SalonStatus {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: SAST,
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
  });
  const parts = formatter.formatToParts(now);

  let hour = 0;
  let minute = 0;
  let weekday = "";
  for (const part of parts) {
    if (part.type === "hour") hour = Number(part.value);
    if (part.type === "minute") minute = Number(part.value);
    if (part.type === "weekday") weekday = part.value;
  }

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const day = dayMap[weekday] ?? 0;
  const minutes = hour * 60 + minute;

  const rule = HOURS[day];
  const dayLabel = DAY_LABELS[day];

  if (rule.closed) {
    return {
      isOpen: false,
      todayHours: "Closed",
      label: `${dayLabel} Closed`,
    };
  }

  const isOpen = minutes >= rule.openMinutes && minutes < rule.closeMinutes;
  const todayHours = `${minutesToHM(rule.openMinutes)} – ${minutesToHM(rule.closeMinutes)}`;

  return {
    isOpen,
    todayHours,
    label: isOpen ? "Open Now" : "Closed Now",
  };
}
