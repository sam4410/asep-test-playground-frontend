import { useEffect, useState } from "react";
import type { Habit } from "../src/lib/habitStore";
import {
  getAllReminders,
  getNotificationPermission,
  registerServiceWorker,
  removeReminder,
  requestNotificationPermission,
  setReminder,
  type ReminderSetting,
} from "../lib/notifications";

interface ReminderSettingsProps {
  /** The habits reminders can be configured for. */
  habits: Habit[];
}

/**
 * Lets users set, edit, or clear a daily reminder time per habit. Reminder
 * state is persisted via lib/notifications.ts (localStorage-backed) and
 * scheduling/permission requests happen through that module so this
 * component stays focused on rendering and user interaction.
 */
export default function ReminderSettings({ habits }: ReminderSettingsProps) {
  const [reminders, setReminders] = useState<Record<string, ReminderSetting>>(
    {}
  );
  const [permission, setPermission] =
    useState<NotificationPermission>("default");
  const [draftTimes, setDraftTimes] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);

  function refresh() {
    setReminders(getAllReminders());
    setPermission(getNotificationPermission());
  }

  useEffect(() => {
    registerServiceWorker();
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleEnableNotifications() {
    const result = await requestNotificationPermission();
    setPermission(result);
    if (result === "denied") {
      setNotice(
        "Notifications are blocked. Enable them in your browser settings to receive reminders."
      );
    } else {
      setNotice(null);
    }
  }

  function handleTimeChange(habitId: string, value: string) {
    setDraftTimes((prev) => ({ ...prev, [habitId]: value }));
  }

  function handleSave(habit: Habit) {
    const time = (draftTimes[habit.id] ?? reminders[habit.id]?.time ?? "").trim();
    if (!time) {
      setNotice("Pick a time before saving a reminder.");
      return;
    }
    setReminder(habit.id, time, habit.name, true);
    setNotice(null);
    refresh();
  }

  function handleToggleEnabled(habit: Habit) {
    const existing = reminders[habit.id];
    if (!existing) return;
    setReminder(habit.id, existing.time, habit.name, !existing.enabled);
    refresh();
  }

  function handleClear(habit: Habit) {
    removeReminder(habit.id);
    setDraftTimes((prev) => {
      const next = { ...prev };
      delete next[habit.id];
      return next;
    });
    refresh();
  }

  return (
    <section className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-semibold text-text">
          Reminders
        </h2>
        <p className="mt-1 text-sm text-subtext">
          Get a gentle nudge at the same time each day for any habit.
        </p>
      </div>

      {permission !== "granted" && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
          <p className="text-sm text-text">
            Turn on notifications to receive habit reminders.
          </p>
          <button
            type="button"
            onClick={handleEnableNotifications}
            className="shrink-0 rounded-xl bg-primary px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            Enable notifications
          </button>
        </div>
      )}

      {notice && (
        <p className="rounded-xl border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
          {notice}
        </p>
      )}

      {habits.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border bg-card p-4 text-sm text-subtext">
          Add a habit first to set a reminder for it.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {habits.map((habit) => {
            const reminder = reminders[habit.id];
            const timeValue = draftTimes[habit.id] ?? reminder?.time ?? "";

            return (
              <li
                key={habit.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-text">{habit.name}</p>
                    {reminder ? (
                      <p className="mt-0.5 text-xs text-subtext">
                        {reminder.enabled
                          ? `Reminder at ${reminder.time}`
                          : `Reminder at ${reminder.time} (paused)`}
                      </p>
                    ) : (
                      <p className="mt-0.5 text-xs text-subtext">
                        No reminder set
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="time"
                      value={timeValue}
                      onChange={(e) =>
                        handleTimeChange(habit.id, e.target.value)
                      }
                      aria-label={`Reminder time for ${habit.name}`}
                      className="rounded-xl border border-border bg-background px-3 py-1.5 text-sm text-text outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => handleSave(habit)}
                      className="rounded-xl bg-primary px-3 py-1.5 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      {reminder ? "Update" : "Set reminder"}
                    </button>
                    {reminder && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleToggleEnabled(habit)}
                          className="rounded-xl border border-border px-3 py-1.5 text-sm font-medium text-subtext transition hover:bg-background"
                        >
                          {reminder.enabled ? "Pause" : "Resume"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleClear(habit)}
                          className="rounded-xl px-3 py-1.5 text-sm font-medium text-danger transition hover:bg-danger/10"
                        >
                          Remove
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
