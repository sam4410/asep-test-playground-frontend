/**
 * Pure functions to compute streaks and short history windows for habits,
 * operating on local-timezone date keys (YYYY-MM-DD). These functions take
 * plain data (a completions map) rather than reaching into storage, so they
 * are easy to test and safe to reuse on the server or client.
 */

export interface DayStatus {
  date: string; // YYYY-MM-DD
  completed: boolean;
}

/** Formats a Date into a local-timezone YYYY-MM-DD key. */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parses a YYYY-MM-DD key into a local-midnight Date (no UTC shifting). */
function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/** Returns a new Date offset by `days` (can be negative), local time. */
function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Computes the current streak: the number of consecutive days, counting
 * backward from `today`, that are marked completed. If today has not yet
 * been completed, the streak counts consecutive completed days ending
 * yesterday (so users don't lose their streak display just for not having
 * checked off today yet). Editing/logging past days works naturally because
 * this simply walks backward through the completions map day-by-day.
 *
 * @param completions map of dateKey -> completed
 * @param today reference date (defaults to now), used for testability
 */
export function computeCurrentStreak(
  completions: Record<string, boolean>,
  today: Date = new Date()
): number {
  const todayKey = formatDateKey(today);
  let cursor = completions[todayKey] ? today : addDays(today, -1);

  // If neither today nor yesterday is completed, streak is 0.
  if (!completions[formatDateKey(cursor)]) {
    return 0;
  }

  let streak = 0;
  while (completions[formatDateKey(cursor)]) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/**
 * Returns an array of the last `count` days (default 7), oldest first,
 * ending at `today`, with each day's completion status. Suitable for
 * rendering a row of dots.
 */
export function computeLastNDays(
  completions: Record<string, boolean>,
  count: number = 7,
  today: Date = new Date()
): DayStatus[] {
  const days: DayStatus[] = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    const date = addDays(today, -i);
    const dateKey = formatDateKey(date);
    days.push({
      date: dateKey,
      completed: Boolean(completions[dateKey]),
    });
  }
  return days;
}

/**
 * Computes the longest streak ever recorded within the given completions
 * map (not bounded to the last 7 days). Useful for potential "best streak"
 * displays, exposed here since it shares the same date-walking logic.
 */
export function computeLongestStreak(completions: Record<string, boolean>): number {
  const completedKeys = Object.keys(completions).filter((key) => completions[key]);
  if (completedKeys.length === 0) return 0;

  const sortedDates = completedKeys
    .map((key) => parseDateKey(key))
    .sort((a, b) => a.getTime() - b.getTime());

  let longest = 1;
  let current = 1;
  for (let i = 1; i < sortedDates.length; i += 1) {
    const diffDays = Math.round(
      (sortedDates[i].getTime() - sortedDates[i - 1