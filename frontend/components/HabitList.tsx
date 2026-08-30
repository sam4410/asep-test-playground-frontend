import { useEffect, useState } from "react";
import { habitStore, type Habit } from "../src/lib/habitStore";
import { computeCurrentStreak, computeLastNDays } from "../src/lib/streak";
import HabitForm, { type HabitFormValues } from "./HabitForm";

interface HabitListProps {
  /** Called whenever habits change (add/edit/delete) so parents can refresh. */
  onChange?: () => void;
}

/**
 * Manages the full lifecycle of habits: add new, edit existing name/target,
 * and delete with a confirmation step. Persists everything through
 * habitStore. Also renders each habit's current streak and a 7-day history
 * of dots so this list doubles as a lightweight management view.
 */
export default function HabitList({ onChange }: HabitListProps) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  function refresh() {
    setHabits(habitStore.getHabits());
    onChange?.();
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleAdd(values: HabitFormValues) {
    habitStore.addHabit(values.name);
    setShowAddForm(false);
    refresh();
  }

  function handleEdit(habitId: string, values: HabitFormValues) {
    habitStore.updateHabit(habitId, { name: values.name });
    setEditingId(null);
    refresh();
  }

  function confirmDelete(habitId: string) {
    habitStore.deleteHabit(habitId);
    setPendingDeleteId(null);
    refresh();
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-lg font-semibold text-text">
          Manage habits
        </h2>
        {!showAddForm && (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="rounded-xl bg-primary px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            + Add habit
          </button>
        )}
      </div>

      {showAddForm && (
        <HabitForm
          onSubmit={handleAdd}
          onCancel={() => setShowAddForm(false)}
          submitLabel="Add habit"
        />
      )}

      {habits.length === 0 && !showAddForm && (
        <p className="rounded-2xl border border-dashed border-border bg-card p-4 text-sm text-subtext">
          No habits yet. Add one to start building your streak.
        </p>
      )}

      <ul className="flex flex-col gap-3">
        {habits.map((habit) => {
          const completions = habitStore.getCompletionsForHabit(habit.id);
          const streak = computeCurrentStreak(completions);
          const last7 = computeLastNDays(completions, 7);
          const isEditing = editingId === habit.id;
          const isConfirmingDelete = pendingDeleteId === habit.id;

          return (
            <li key={habit.id}>
              {isEditing ? (
                <HabitForm
                  habit={habit}
                  onSubmit={(values) => handleEdit(habit.id, values)}
                  onCancel={() => setEditingId(null)}
                  submitLabel="Save changes"
                />
              ) : (
                <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-text">
                          {habit.name}
                        </span>
                        {streak > 0 && (
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                            🔥 {streak} day{streak === 1 ? "" : "s"}
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-center gap-1">
                        {last7.map((day) => (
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

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingId(habit.id)}
                        className="rounded-lg px-2 py-1 text-xs font-medium text-subtext transition hover:bg-background"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(habit.id)}
                        className="rounded-lg px-2 py-1 text-xs font-medium text-danger transition hover:bg-danger/10"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {isConfirmingDelete && (
                    <div className="mt-3 flex items-center justify-between rounded-xl border border-danger/30 bg-danger/5 p-3">
                      <p className="text-sm text-text">
                        Delete &quot;{habit.name}&quot; and its history? This
                        can&apos;t be undone.
                      </p>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => confirmDelete(habit.id)}
                          className="rounded-lg bg-danger px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-subtext transition hover:bg-background"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}