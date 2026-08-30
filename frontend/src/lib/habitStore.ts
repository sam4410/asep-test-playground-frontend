/**
 * localStorage-backed repository for habits and daily completion records.
 *
 * Data model:
 * - Habit: metadata about a habit the user wants to build.
 * - CompletionRecord: a map of dateKey (YYYY-MM-DD, local timezone) -> boolean
 *   stored per habit, allowing editing/logging of past days without
 *   breaking streak logic (see lib/streak.ts).
 *
 * All reads/writes are guarded for SSR (Next.js) environments where
 * `window`/`localStorage` may not exist.
 */

export interface Habit {
  id: string;
  name: string;
  createdAt: string; // ISO timestamp
}

/** completions[habitId][dateKey] = true when completed that day */
export type CompletionsMap = Record<string, Record<string, boolean>>;

const HABITS_KEY = "habit-tracker:habits";
const COMPLETIONS_KEY = "habit-tracker:completions";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

function readHabits(): Habit[] {
  if (!isBrowser()) return [];
  return safeParse<Habit[]>(window.localStorage.getItem(HABITS_KEY), []);
}

function writeHabits(habits: Habit[]): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

function readCompletions(): CompletionsMap {
  if (!isBrowser()) return {};
  return safeParse<CompletionsMap>(window.localStorage.getItem(COMPLETIONS_KEY), {});
}

function writeCompletions(completions: CompletionsMap): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
}

function generateId(): string {
  if (isBrowser() && "crypto" in window && "randomUUID" in window.crypto) {
    return window.crypto.randomUUID();
  }
  return `habit_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Returns the local-timezone date key (YYYY-MM-DD) for a given Date,
 * defaulting to "now". Uses local getFullYear/getMonth/getDate so that
 * behavior is stable across timezones (no UTC conversion drift).
 */
export function toDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export const habitStore = {
  /** Returns all habits, ordered by creation time (oldest first). */
  getHabits(): Habit[] {
    return readHabits().sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  },

  getHabit(habitId: string): Habit | undefined {
    return readHabits().find((h) => h.id === habitId);
  },

  /** Adds a new habit and returns it. */
  addHabit(name: string): Habit {
    const trimmed = name.trim();
    const habit: Habit = {
      id: generateId(),
      name: trimmed,
      createdAt: new Date().toISOString(),
    };
    const habits = readHabits();
    habits.push(habit);
    writeHabits(habits);
    return habit;
  },

  /** Updates an existing habit's editable fields (currently just name). */
  updateHabit(habitId: string, updates: Partial<Pick<Habit, "name">>): Habit | undefined {
    const habits = readHabits();
    const idx = habits.findIndex((h) => h.id === habitId);
    if (idx === -1) return undefined;
    const updated: Habit = {
      ...habits[idx],
      ...(updates.name !== undefined ? { name: updates.name.trim() } : {}),
    };
    habits[idx] = updated;
    writeHabits(habits);
    return updated;
  },

  /** Deletes a habit and its associated completion history. */
  deleteHabit(habitId: string): void {
    const habits = readHabits().filter((h) => h.id !== habitId);
    writeHabits(habits);

    const completions = readCompletions();
    if (completions[habitId]) {
      delete completions[habitId];
      writeCompletions(completions);
    }
  },

  /**
   * Returns the full completion record (dateKey -> boolean) for a habit.
   */
  getCompletionsForHabit(habitId: string): Record<string, boolean> {
    const completions = readCompletions();
    return completions[habitId] ?? {};
  },

  /**
   * Returns whether a habit was completed on a given date key.
   * Defaults to today's local date if none is provided.
   */
  isCompletedOn(habitId: string, dateKey: string = toDateKey()): boolean {
    const completions = readCompletions();
    return Boolean(completions[habitId]?.[dateKey]);
  },

  /**
   * Sets (or clears) completion status for a habit on a given date.
   * Supports logging/editing past days, not just "today" — this is what
   * lets streaks be corrected after the fact without breaking logic.
   */
  setCompletion(habitId: string, dateKey: string, completed: boolean): void {
    const completions = readCompletions();
    if (!completions[habitId]) {
      completions[habitId] = {};
    }
    if (completed) {
      completions[habitId][dateKey] = true;
    } else {
      delete completions[habitId][dateKey];
    }
    writeCompletions(completions);
  },

  /** Convenience toggle for a given date key (defaults to today). */
  toggleCompletion(habitId: string, dateKey: string = toDateKey()): boolean {
    const wasCompleted = this.isCompletedOn(habitId, dateKey);
    this.setCompletion(habitId, dateKey, !wasCompleted);
    return !wasCompleted;
  },

  /** Clears all habit-tracker data from localStorage (useful for tests/reset). */
  clearAll(): void {
    if (!isBrowser()) return;
    window.localStorage.removeItem(HABITS_KEY);
    window.localStorage.removeItem(COMPLETIONS_KEY);
  },
};
