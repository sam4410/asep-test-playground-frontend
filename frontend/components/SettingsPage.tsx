import { useEffect, useState } from "react";
import { habitStore } from "../src/lib/habitStore";
import {
  fetchSettings,
  getCachedSettings,
  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

type LoadState = "loading" | "ready" | "error";

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
 * resetting preferences and a link out to the existing per-habit
 * ReminderSettings component so reminder scheduling stays configurable
 * from the same place.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsResponse | null>(
    getCachedSettings()
  );
  const [loadState, setLoadState] = useState<LoadState>(
    settings ? "ready" : "loading"
  );
  const [resetTime, setResetTime] = useState<string>("08:00"); // Default reset time
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false); // State for notifications
  const [theme, setTheme] = useState<string>("light"); // Default theme

  useEffect(() => {
    if (loadState === "loading") {
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");
        setTheme(fetchedSettings.theme || "light"); // Set theme from fetched settings or default to light
      }).catch(() => {
        setLoadState("error");
      });
    }
  }, [loadState]);

  const handleResetTimeChange = (time: string) => {
    setResetTime(time);
  };

  const handleToggleNotifications = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    // Logic to handle enabling/disabling notifications can be added here
  };

  const handleThemeChange = (selectedTheme: string) => {
    setTheme(selectedTheme);
    // Logic to handle theme change can be added here
  };

  const handleUpdateSettings = async () => {
    if (settings) {
      await updateSettings({ notificationsEnabled, theme });
    }
  };

  useEffect(() => {
    handleUpdateSettings();
  }, [notificationsEnabled, theme]);

  const handleExportData = () => {
    // Logic to handle data export
    console.log("Exporting data...");
  };

  const handleResetData = async () => {
    // Logic to handle data reset
    console.log("Resetting data...");
    await resetSettings(); // Call the resetSettings function
    setSettings(null); // Clear settings after reset
  };

  return (
    <div className="settings-page">
      <h1 className="font-heading text-2xl">Settings</h1>
      <div className="flex flex-col gap-4">
        <TimePicker 
          label="Daily Habit Reset Time" 
          value={resetTime} 
          onChange={handleResetTimeChange} 
        />
        <ReminderSettings habits={habitStore.getAll()} />
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <input 
            type="checkbox" 
            checked={notificationsEnabled}
            onChange={(e) => handleToggleNotifications(e.target.checked)} 
            className="toggle-checkbox"
          />
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={handleExportData} className="bg-primary text-white rounded-md p-2">
            Export Data
          </button>
          <button onClick={handleResetData} className="bg-danger text-white rounded-md p-2">
            Reset Data
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="theme" className="text-sm font-medium text-text">
            Theme
          </label>
          <select
            id="theme"
            value={theme}
            onChange={(e) => handleThemeChange(e.target.value)}
            className="mt-1 block w-full border border-border rounded-md p-2"
          >
            {THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

type LoadState = "loading" | "ready" | "error";

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
 * resetting preferences and a link out to the existing per-habit
 * ReminderSettings component so reminder scheduling stays configurable
 * from the same place.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsResponse | null>(
    getCachedSettings()
  );
  const [loadState, setLoadState] = useState<LoadState>(
    settings ? "ready" : "loading"
  );
  const [resetTime, setResetTime] = useState<string>("08:00"); // Default reset time
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false); // State for notifications
  const [theme, setTheme] = useState<string>("light"); // Default theme

  useEffect(() => {
    if (loadState === "loading") {
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");
        setTheme(fetchedSettings.theme || "light"); // Set theme from fetched settings or default to light
      }).catch(() => {
        setLoadState("error");
      });
    }
  }, [loadState]);

  const handleResetTimeChange = (time: string) => {
    setResetTime(time);
  };

  const handleToggleNotifications = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    // Logic to handle enabling/disabling notifications can be added here
  };

  const handleThemeChange = (selectedTheme: string) => {
    setTheme(selectedTheme);
    // Logic to handle theme change can be added here
  };

  const handleUpdateSettings = async () => {
    if (settings) {
      await updateSettings({ notificationsEnabled, theme });
    }
  };

  useEffect(() => {
    handleUpdateSettings();
  }, [notificationsEnabled, theme]);

  const handleExportData = () => {
    // Logic to handle data export
    console.log("Exporting data...");
  };

  const handleResetData = async () => {
    // Logic to handle data reset
    console.log("Resetting data...");
    await resetSettings(); // Call the resetSettings function
    setSettings(null); // Clear settings after reset
  };

  return (
    <div className="settings-page">
      <h1 className="font-heading text-2xl">Settings</h1>
      <div className="flex flex-col gap-4">
        <TimePicker 
          label="Daily Habit Reset Time" 
          value={resetTime} 
          onChange={handleResetTimeChange} 
        />
        <ReminderSettings habits={habitStore.getAll()} />
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <input 
            type="checkbox" 
            checked={notificationsEnabled}
            onChange={(e) => handleToggleNotifications(e.target.checked)} 
            className="toggle-checkbox"
          />
        </div>
        <div className="flex flex-col gap-2">
          <button onClick={handleExportData} className="bg-primary text-white rounded-md p-2">
            Export Data
          </button>
          <button onClick={handleResetData} className="bg-danger text-white rounded-md p-2">
            Reset Data
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="theme" className="text-sm font-medium text-text">
            Theme
          </label>
          <select
            id="theme"
            value={theme}
            onChange={(e) => handleThemeChange(e.target.value)}
            className="mt-1 block w-full border border-border rounded-md p-2"
          >
            {THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

type LoadState = "loading" | "ready" | "error";

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
 * resetting preferences and a link out to the existing per-habit
 * ReminderSettings component so reminder scheduling stays configurable
 * from the same place.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsResponse | null>(
    getCachedSettings()
  );
  const [loadState, setLoadState] = useState<LoadState>(
    settings ? "ready" : "loading"
  );
  const [resetTime, setResetTime] = useState<string>("08:00"); // Default reset time
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false); // State for notifications
  const [theme, setTheme] = useState<string>("light"); // Default theme

  useEffect(() => {
    if (loadState === "loading") {
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");
        setTheme(fetchedSettings.theme || "light"); // Set theme from fetched settings or default to light
      }).catch(() => {
        setLoadState("error");
      });
    }
  }, [loadState]);

  const handleResetTimeChange = (time: string) => {
    setResetTime(time);
  };

  const handleToggleNotifications = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    // Logic to handle enabling/disabling notifications can be added here
  };

  const handleThemeChange = (selectedTheme: string) => {
    setTheme(selectedTheme);
    // Logic to handle theme change can be added here
  };

  const handleUpdateSettings = async () => {
    if (settings) {
      await updateSettings({ notificationsEnabled, theme });
    }
  };

  useEffect(() => {
    handleUpdateSettings();
  }, [notificationsEnabled, theme]);

  return (
    <div className="settings-page">
      <h1 className="font-heading text-2xl">Settings</h1>
      <div className="flex flex-col gap-4">
        <TimePicker 
          label="Daily Habit Reset Time" 
          value={resetTime} 
          onChange={handleResetTimeChange} 
        />
        <ReminderSettings habits={habitStore.getAll()} />
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <input 
            type="checkbox" 
            checked={notificationsEnabled}
            onChange={(e) => handleToggleNotifications(e.target.checked)} 
            className="toggle-checkbox"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="theme" className="text-sm font-medium text-text">
            Theme
          </label>
          <select
            id="theme"
            value={theme}
            onChange={(e) => handleThemeChange(e.target.value)}
            className="mt-1 block w-full border border-border rounded-md p-2"
          >
            {THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

type LoadState = "loading" | "ready" | "error";

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
 * resetting preferences and a link out to the existing per-habit
 * ReminderSettings component so reminder scheduling stays configurable
 * from the same place.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsResponse | null>(
    getCachedSettings()
  );
  const [loadState, setLoadState] = useState<LoadState>(
    settings ? "ready" : "loading"
  );
  const [resetTime, setResetTime] = useState<string>("08:00"); // Default reset time
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false); // State for notifications

  useEffect(() => {
    if (loadState === "loading") {
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");
      }).catch(() => {
        setLoadState("error");
      });
    }
  }, [loadState]);

  const handleResetTimeChange = (time: string) => {
    setResetTime(time);
  };

  const handleToggleNotifications = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    // Logic to handle enabling/disabling notifications can be added here
  };

  const handleUpdateSettings = async () => {
    if (settings) {
      await updateSettings({ notificationsEnabled });
    }
  };

  useEffect(() => {
    handleUpdateSettings();
  }, [notificationsEnabled]);

  return (
    <div className="settings-page">
      <h1 className="font-heading text-2xl">Settings</h1>
      <div className="flex flex-col gap-4">
        <TimePicker 
          label="Daily Habit Reset Time" 
          value={resetTime} 
          onChange={handleResetTimeChange} 
        />
        <ReminderSettings habits={habitStore.getAll()} />
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <input 
            type="checkbox" 
            checked={notificationsEnabled}
            onChange={(e) => handleToggleNotifications(e.target.checked)} 
            className="toggle-checkbox"
          />
        </div>
      </div>
    </div>
  );
}  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

type LoadState = "loading" | "ready" | "error";

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
 * resetting preferences and a link out to the existing per-habit
 * ReminderSettings component so reminder scheduling stays configurable
 * from the same place.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsResponse | null>(
    getCachedSettings()
  );
  const [loadState, setLoadState] = useState<LoadState>(
    settings ? "ready" : "loading"
  );
  const [resetTime, setResetTime] = useState<string>("08:00"); // Default reset time

  useEffect(() => {
    if (loadState === "loading") {
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");
      }).catch(() => {
        setLoadState("error");
      });
    }
  }, [loadState]);

  const handleResetTimeChange = (time: string) => {
    setResetTime(time);
  };

  return (
    <div className="settings-page">
      <h1 className="font-heading text-2xl">Settings</h1>
      <div className="flex flex-col gap-4">
        <TimePicker 
          label="Daily Habit Reset Time" 
          value={resetTime} 
          onChange={handleResetTimeChange} 
        />
        <ReminderSettings habits={habitStore.getAll()} />
      </div>
    </div>
  );
}
  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import ReminderSettings from "./ReminderSettings";

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "fr", label: "Français" },
];

type LoadState = "loading" | "ready" | "error";

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
 * resetting preferences and a link out to the existing per-habit
 * ReminderSettings component so reminder scheduling stays configurable
 * from the same place.
 */
export default function SettingsPage() {
  const [settings, setSettings] = useState<SettingsResponse | null>(
    getCachedSettings()
  );
  const [loadState, setLoadState] = useState<LoadState>(
    settings ? "ready" : "loading"
  );
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      setLoadState("loading");
      try {
        const freshSettings = await fetchSettings();
        setSettings(freshSettings);
        setLoadState("ready");
      } catch (err) {
        setLoadState("error");
        setError(err instanceof Error ? err.message : "Failed to load settings.");
      }
    }
    loadSettings();
  }, []);

  async function handleUpdate(update: SettingsUpdate) {
    setSaving(true);
    setError(null);
    try {
      const saved = await updateSettings(update);
      setSettings(saved);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save your changes."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    setSaving(true);
    setError(null);
    try {
      const fresh = await resetSettings();
      setSettings(fresh);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to reset settings."
      );
    } finally {
      setSaving(false);
      setConfirmingReset(false);
    }
  }

  if (loadState === "loading") {
    return (
      <div className="flex items-center justify-center py-24">
        <p className="text-sm text-subtext">Loading settings…</p>
      </div>
    );
  }

  if (loadState === "error" || !settings) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card p-6 text-center">
        <p className="text-sm text-danger">
          {error ?? "Couldn't load settings. Please try again."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-text">Settings</h1>
        <p className="text-sm text-subtext">
          Manage your appearance, notification, and account preferences.
        </p>
      </header>

      {error && (
        <p className="rounded-xl border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
          {error}
        </p>
      )}

      <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-subtext">
          Appearance
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="theme" className="text-sm font-medium text-text">
            Theme
          </label>
          <select
            id="theme"
            value={settings.theme}
            disabled={saving}
            onChange={(e) => handleUpdate({ theme: e.target.value })}
          >
            {THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button 
          onClick={handleReset} 
          className="mt-4 rounded-md bg-danger text-white py-2 px-4"
          disabled={saving}
        >
          Reset
        </button>
      </section>
    </div>
  );
}      {error && (
        <p className="rounded-xl border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
          {error}
        </p>
      )}

      <section className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-subtext">
          Appearance
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="theme" className="text-sm font-medium text-text">
            Theme
          </label>
          <select
            id="theme"
            value={settings.theme}
            disabled={saving}
            onChange={(e) => handleUpdate({ theme: e.target.value })}
          >
            {THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </section>
    </div>
  );
}