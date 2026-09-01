import { useEffect, useState } from "react";
import type { Habit } from "../src/lib/habitStore";

export interface HabitFormValues {
  name: string;
  target: string;
}

interface HabitFormProps {
  /** When provided, the form operates in "edit" mode for this habit. */
  habit?: Habit;
  /** Called with the trimmed values when the user submits a valid form. */
  onSubmit: (values: HabitFormValues) => void;
  /** Called when the user cancels out of the form. */
  onCancel?: () => void;
  submitLabel?: string;
}

/**
 * Shared add/edit form for habits. Renders a name field and an optional
 * "target" field (e.g. "8 glasses", "20 minutes") that is free-text since
 * habits can be quantified in different units.
 */
export default function HabitForm({
  habit,
  onSubmit,
  onCancel,
  submitLabel,
}: HabitFormProps) {
  const [name, setName] = useState(habit?.name ?? "");
  const [target, setTarget] = useState(
    (habit as Habit & { target?: string })?.target ?? ""
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setName(habit?.name ?? "");
    setTarget((habit as Habit & { target?: string })?.target ?? "");
    setError(null);
  }, [habit]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Give your habit a name to keep going.");
      return;
    }
    setError(null);
    onSubmit({ name: trimmedName, target: target.trim() });
    if (!habit) {
      setName("");
      setTarget("");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border bg-card p-4 shadow-sm"
    >
      <div className="mb-3">
        <label
          htmlFor="habit-name"
          className="mb-1 block text-sm font-medium text-text"
        >
          Habit name
        </label>
        <input
          id="habit-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Drink 8 glasses of water"
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary"
        />
      </div>

      <div className="mb-3">
        <label
          htmlFor="habit-target"
          className="mb-1 block text-sm font-medium text-text"
        >
          Target <span className="font-normal text-subtext">(optional)</span>
        </label>
        <input
          id="habit-target"
          type="text"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="e.g. 8 glasses, 20 minutes"
          className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm text-text outline-none focus:border-primary"
        />
      </div>

      {error && (
        <p className="mb-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          {submitLabel ?? (habit ? "Save changes" : "Add habit")}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-subtext transition hover:bg-background"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
