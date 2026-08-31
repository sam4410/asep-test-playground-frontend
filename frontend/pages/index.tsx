import { useEffect, useState } from "react";
import { habitStore } from "../lib/habitStore";

interface DayStatus {
  date: string;
  completed: boolean;
}

interface HabitViewModel {
  habit: { id: string; name: string };
  completedToday: boolean;
  streak: number;
  last7Days: DayStatus[];
}

export default function HabitDashboard() {
  const [habits, setHabits] = useState<HabitViewModel[]>([]);
  const [newHabitName, setNewHabitName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  const todayLabel = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  function refresh() {
    const data = habitStore.getTodayView();
    setHabits(data);
  }

  useEffect(() => {
    refresh();
  }, []);

  const hasHabits = habits.length > 0;

  function isEditing(habitId: string): boolean {
    return editingId === habitId;
  }

  function handleToggle(habitId: string) {
    habitStore.toggleCompletion(habitId);
    refresh();
  }

  function handleAddHabit(e: React.FormEvent) {
    e.preventDefault();
    const name = newHabitName.trim();
    if (!name) return;
    habitStore.addHabit(name);
    setNewHabitName("");
    refresh();
  }

  function handleDelete(habitId: string) {
    habitStore.deleteHabit(habitId);
    refresh();
  }

  function startEdit(habit: { id: string; name: string }) {
    setEditingId(habit.id);
    setEditingName(habit.name);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingName("");
  }

  function saveEdit(habitId: string) {
    const name = editingName.trim();
    if (name) {
      habitStore.updateHabit(habitId, name);
    }
    setEditingId(null);
    setEditingName("");
    refresh();
  }

  return (
    <div className="min-h-screen bg-background text-text">
      <main className="mx-auto max-w-xl px-4 py-10">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-text">Today's Habits</h1>
          <p className="mt-1 text-sm text-subtext">{todayLabel}</p>
        </header>

        <form
          onSubmit={handleAddHabit}
          className="mb-6 flex items-center gap-2 rounded-2xl border border-border bg-card p-3 shadow-sm"
        >
          <input
            type="text"
            value={newHabitName}
            onChange={(e) => setNewHabitName(e.target.value)}
            placeholder="Add a new habit, e.g. Drink 8 glasses of water"
            className="flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Add
          </button>
        </form>

        {!hasHabits && (
          <p className="rounded-2xl border border-dashed border-border bg-card p-4 text-sm text-subtext">
            No habits yet. Add one above to start building your streak.
          </p>
        )}

        <ul className="flex flex-col gap-3">
          {habits.map(({ habit, completedToday, streak, last7Days }) => (
            <li
              key={habit.id}
              className="rounded-2xl border border-border bg-card p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={completedToday}
                    onChange={() => handleToggle(habit.id)}
                    aria-label={`Mark "${habit.name}" done today`}
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded-md border-border"
                  />
                  <div>
                    {isEditing(habit.id) ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          className="rounded-lg border border-border bg-background px-2 py-1 text-sm text-text outline-none focus:border-primary"
                        />
                        <button
                          type="button"
                          onClick={() => saveEdit(habit.id)}
                          className="rounded-lg bg-primary px-2 py-1 text-xs font-medium text-white hover:opacity-90"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="rounded-lg border border-border px-2 py-1 text-xs font-medium text-subtext hover:bg-background"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            "font-medium text-text " +
                            (completedToday ? "line-through text-subtext" : "")
                          }
                        >
                          {habit.name}
                        </span>
                        {streak > 0 && (
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            🔥 {streak} day{streak === 1 ? "" : "s"}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-2 flex items-center gap-1">
                      {last7Days.map((day) => (
                        <span
                          key={day.date}
                          title={day.date}
                          className={
                            "h-2.5 w-2.5 rounded-full border " +
                            (day.completed
                              ? "border-primary bg-primary"
                              : "border-border bg-transparent")
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {!isEditing(habit.id) && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(habit)}
                      className="rounded-lg px-2 py-1 text-xs font-medium text-subtext transition hover:bg-background"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(habit.id)}
                      className="rounded-lg px-2 py-1 text-xs font-medium text-danger transition hover:bg-danger/10"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}