// Meeting schedule shared by the Scheduling & Timeline page and the home page.

// "event" is for one-off events of major importance (demos, reviews, etc.).
export type EventType = "coach" | "client" | "team" | "event";

export type TimelineEvent = {
  date: string; // YYYY-MM-DD
  time: string;
  title: string;
  type: EventType;
  tbd?: string; // Set when the meeting isn't confirmed; shown instead of the time.
};

export type MeetingSeries = {
  type: EventType;
  title: string;
  cadence: string;
  time: string;
  // First meeting (YYYY-MM-DD) and weeks between meetings. Without everyWeeks
  // the series isn't added to the timeline; list its meetings in EXTRA_EVENTS.
  start?: string;
  everyWeeks?: number;
};

// Recurring meetings. The timeline below is generated from these through SCHEDULE_END.
export const SERIES: MeetingSeries[] = [
  {
    type: "client",
    title: "Client meeting with Jeanne Lovmo",
    cadence: "Every 2 weeks, Tuesdays",
    time: "2:00 – 3:00 PM",
    start: "2026-09-15",
    everyWeeks: 2,
  },
  {
    type: "coach",
    title: "Coach meeting with Vinir Rai",
    cadence: "Weekly, Thursdays",
    time: "2:30 – 3:00 PM",
    start: "2026-09-24",
    everyWeeks: 1,
  },
  {
    type: "team",
    title: "Team meeting",
    cadence: "Weekly, Sundays",
    time: "8:00 – 9:00 PM",
    start: "2026-09-28",
  },
];

// Last date to generate meetings for (last day of fall classes).
const SCHEDULE_END = "2026-12-02";

// Generated meetings that aren't confirmed yet, keyed by date.
const TBD_DATES: Record<string, string> = {
  "2026-11-26": "Thanksgiving",
};

// Regular meetings that didn't happen, by date and type.
const CANCELLED: { date: string; type: EventType }[] = [{ date: "2026-11-19", type: "coach" }];

// One-off meetings that don't follow a series (e.g. a rescheduled or extra meeting).
const EXTRA_EVENTS: TimelineEvent[] = [
  {
    date: "2026-09-28",
    time: "1:25 – 2:40 PM",
    title: "Team meeting",
    type: "team",
  },
  {
    date: "2026-10-11",
    time: "8:00 – 9:00 PM",
    title: "Team meeting",
    type: "team",
  },
  {
    date: "2026-10-14",
    time: "11:59 PM",
    title: "Demo video due (2 workflows)",
    type: "event",
  },
  {
    date: "2026-11-01",
    time: "8:00 – 9:00 PM",
    title: "Team meeting",
    type: "team",
  },
  {
    date: "2026-11-11",
    time: "1:30 – 3:00 PM",
    title: "Team meeting",
    type: "team",
  },
  {
    date: "2026-11-14",
    time: "Time not recorded",
    title: "Team meeting: finishing the MVP",
    type: "team",
  },
  {
    date: "2026-11-18",
    time: "Time not recorded",
    title: "Team meeting: preparing for the Steering Group showcase",
    type: "team",
  },
  {
    date: "2026-12-04",
    time: "Time not recorded",
    title: "Team meeting: project work session",
    type: "team",
  },
  {
    date: "2026-12-06",
    time: "Time not recorded",
    title: "Team meeting: recording the final presentation",
    type: "team",
  },
  {
    date: "2026-11-12",
    time: "TBD",
    title: "MVP due",
    type: "event",
  },
  {
    date: "2026-11-15",
    time: "TBD",
    title: "Formal submission due",
    type: "event",
  },
  {
    date: "2026-11-19",
    time: "3:00 – 4:00 PM",
    title: "Steering Group showcase",
    type: "event",
  },
  {
    date: "2026-11-24",
    time: "3:00 PM",
    title: "Meeting with Jeanne Lovmo and Quinton Johnson",
    type: "client",
  },
  {
    date: "2026-12-03",
    time: "3:00 PM",
    title: "Technical review with the Steering Group's tech experts",
    type: "client",
  },
  {
    date: "2026-12-06",
    time: "11:59 PM",
    title: "Final presentation and team website due",
    type: "event",
  },
  {
    date: "2026-12-08",
    time: "TBD",
    title: "Client handoff meeting and repository transfer",
    type: "event",
  },
];

function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Minutes after midnight that a time like "2:30 – 3:00 PM" starts, used to
// order meetings on the same day. "TBD" times sort to the end of the day.
function startMinutes(time: string): number {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!match) return 24 * 60;
  const period = (match[3] ?? time.match(/(AM|PM)\s*$/i)?.[1] ?? "AM").toUpperCase();
  const hours = (Number(match[1]) % 12) + (period === "PM" ? 12 : 0);
  return hours * 60 + Number(match[2]);
}

function buildTimeline(): TimelineEvent[] {
  const events = [...EXTRA_EVENTS];
  for (const series of SERIES) {
    if (!series.start || !series.everyWeeks) continue;
    for (
      let date = series.start;
      date <= SCHEDULE_END;
      date = addDays(date, series.everyWeeks * 7)
    ) {
      // A one-off meeting of the same type on that date replaces the regular one.
      if (EXTRA_EVENTS.some((e) => e.date === date && e.type === series.type)) continue;
      if (CANCELLED.some((e) => e.date === date && e.type === series.type)) continue;
      events.push({
        date,
        time: series.time,
        title: series.title,
        type: series.type,
        tbd: TBD_DATES[date],
      });
    }
  }
  return events.sort(
    (a, b) =>
      a.date.localeCompare(b.date) || startMinutes(a.time) - startMinutes(b.time),
  );
}

export const EVENTS = buildTimeline();
