import { useState } from "react";
import { habitStore } from "../src/lib/habitStore";
import { computeLastNDays, type DayStatus } from "../src/lib/streak";

interface HistoryDotsProps {
  /** The habit whose history is being rendered. */
  habitId: string;
  /** Number of days to show, oldest first (defaults to 7). */
  days?: number;
  /** Called after a past day's completion is toggled, so parents can refresh derived state (streak, etc.). */
  onChange?: () => void;
}

/**
 * Renders a compact row of dots representing the last N days (default 7)
 * for a habit — filled if completed, empty otherwise. Past days (not
 * today) are clickable, letting users retroactively log or un-log a missed
 * entry. Today's dot intentionally is not toggled from here since the
 * dashboard checkbox already owns that interaction.
 */
export default function HistoryDots({
  habitId,
  days = 7,
  onChange,
}: HistoryDotsProps) {
  const [history, setHistory] = useState<DayStatus[]>(() =>
    computeLastNDays(habitStore.getCompletionsForHabit(habitId), days)
  );

  function refresh() {
    setHistory(
      computeLastNDays(habitStore.getCompletionsForHabit(habitId), days)
    );
  }

  const todayKey = (() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  })();

  function handleDotClick(day: DayStatus) {
    if (day.date === todayKey) {
      // Today's completion is toggled via the main checkbox to avoid two
      // separate controls doing the same thing.
      return;
    }
    habitStore.setCompletion(habitId, day.date, !day.completed);
    refresh();
    onChange?.();
  }

  function formatDayLabel(dateKey: string): string {
    const [year, month, dayNum] = dateKey.split("-").map(Number);
    const date = new Date(year, month - 1, dayNum);
    return date.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div
      className="flex items-center gap-1.5"
      role="group"
      aria-label="Last 7 days history"
    >
      {history.map((day) => {
        const isToday = day.date === todayKey;
        const label = formatDayLabel(day.date);
        const statusText = day.completed ? "completed" : "missed";

        return (
          <button
            key={day.date}
            type="button"
            onClick={() => handleDotClick(day)}
            disabled={isToday}
            title={`${label}: ${statusText}${
              isToday ? " (use the checkbox to update today)" : ""
            }`}
            aria-label={`${label}, ${statusText}${
              isToday ? "" : ", click to toggle"
            }`}
            aria-pressed={day.completed}
            className={
              "h-3 w-3 rounded-full border transition " +
              (day.completed
                ? "border-primary bg-primary"
                : "border-border bg-transparent") +
              (isToday
                ? " cursor-default ring-2 ring-primary/30 ring-offset-1"
                : " cursor-pointer hover:scale-110 hover:border-primary")
            }
          />
        );
      })}
    </div>
  );
}
