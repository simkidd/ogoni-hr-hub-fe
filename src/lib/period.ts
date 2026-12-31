/** Days as "2026-12-31", both included. Empty means no limit. */
export interface Period {
  from: string;
  to: string;
}
export const allTime: Period = { from: "", to: "" };

export const todayInNigeria = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });

/** The first day of this month, or of the month that is `back` months earlier. */
function monthStart(back = 0) {
  const [year, month] = todayInNigeria().split("-").map(Number);
  return new Date(Date.UTC(year, month - 1 - back, 1))
    .toISOString()
    .slice(0, 10);
}

/** Refuses days that do not exist, such as 30 February. */
export const isDay = (text: string) => {
  const date = new Date(`${text}T00:00:00Z`);
  return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === text;
};

export const periods = {
  month: { label: "This month", from: () => monthStart() },
  quarter: { label: "Last 3 months", from: () => monthStart(2) },
  half: { label: "Last 6 months", from: () => monthStart(5) },
  year: {
    label: "This year",
    from: () => `${todayInNigeria().slice(0, 4)}-01-01`,
  },
};
