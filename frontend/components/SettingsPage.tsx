import React, { useEffect, useState } from "react";
import {
  resetSettings,
  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import { StyleSheet, View, Text, Switch } from 'react-native';
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

} from "../src/lib/settingsClient";
import { StyleSheet, View, Text, Switch } from 'react-native';
import ReminderSettings from "./ReminderSettings";
const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const COLORS = {
  primary: '#4A90E2',
  background: '#F5F7FA',
  card: '#FFFFFF',
  text: '#333333',
  subtext: '#7F8C8D',
  border: '#D1D1D1',
  success: '#28A745',
  danger: '#DC3545',
};

type LoadState = "loading" | "ready" | "error";

/**
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];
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
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleToggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    handleUpdate({ notificationsEnabled: value });
  };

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
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <Switch 
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications} 
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={notificationsEnabled ? COLORS.card : COLORS.border}
          />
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
}  subtext: '#7F8C8D',
  border: '#D1D1D1',
  success: '#28A745',
  danger: '#DC3545',
};

type LoadState = "loading" | "ready" | "error";

/**
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];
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
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleToggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    handleUpdate({ notificationsEnabled: value });
  };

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
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <Switch 
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications} 
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={notificationsEnabled ? COLORS.card : COLORS.border}
          />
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
}  subtext: '#7F8C8D',
  border: '#D1D1D1',
  success: '#28A745',
  danger: '#DC3545',
};

type LoadState = "loading" | "ready" | "error";

/**
const COLORS = {
  primary: '#4A90E2',
  background: '#F5F7FA',
  card: '#FFFFFF',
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
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleToggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    handleUpdate({ notificationsEnabled: value });
  };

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
        <div className="flex items-center">
          <label className="mr-2 text-text">Enable Notifications:</label>
          <Switch 
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications} 
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={notificationsEnabled ? COLORS.card : COLORS.border}
          />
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
}type LoadState = "loading" | "ready" | "error";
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
  const handleToggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
  };
  useEffect(() => {
    if (loadState === "loading") {
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");
      });
    }
  }, [loadState]);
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
}  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
} from "../src/lib/settingsClient";
import { StyleSheet, View, Text, Switch } from 'react-native';
import ReminderSettings from "./ReminderSettings";
import TimePicker from "./TimePicker"; // Importing the new TimePicker component

  updateSettings,
  type SettingsResponse,
  type SettingsUpdate,
const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const COLORS = {
  primary: '#4A90E2',
  background: '#F5F7FA',
  card: '#FFFFFF',
  text: '#333333',
  subtext: '#7F8C8D',
  border: '#D1D1D1',
  success: '#28A745',
  danger: '#DC3545',
};

type LoadState = "loading" | "ready" | "error";

/**
  { value: "system", label: "System" },
];

const LANGUAGE_OPTIONS = [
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

          <TimePicker 
            label="Daily Habit Reset Time" 
            value={resetTime} 
            onChange={handleResetTimeChange} 
          />
          {settings && <ReminderSettings habits={settings.habits} />}
          <div className="flex items-center">
            <label className="mr-2 text-text">Enable Notifications:</label>
            <Switch 
      fetchSettings().then((fetchedSettings) => {
        setSettings(fetchedSettings);
        setLoadState("ready");

/**
 * Full settings screen: account preferences (theme, language, timezone,
 * notifications) backed by the /settings API, plus a danger zone for
          </div>
        </div>
      </div>
      {settings && <ReminderSettings habits={settings.habits} />}
    );
  }
}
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
            <Switch 
              value={notificationsEnabled}
              onValueChange={handleToggleNotifications} 
              trackColor={{ false: COLORS.border, true: COLORS.primary }}
              thumbColor={notificationsEnabled ? COLORS.card : COLORS.border}
            />
          </div>
        </div>
      </div>
    );
  }
}    }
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