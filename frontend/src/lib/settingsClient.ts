/**
 * Client for the /settings API described in the settings API contract.
 * Talks to the backend (theme, language, notification prefs, timezone) and
 * keeps a small local cache so the Settings page can render immediately
 * while a fresh copy loads in the background.
 */

export interface SettingsResponse {
  id: string;
  user_id: string;
  theme: string;
  language: string;
  email_notifications: boolean;
  push_notifications: boolean;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface SettingsUpdate {
  theme?: string;
  language?: string;
  email_notifications?: boolean;
  push_notifications?: boolean;
  timezone?: string;
}

const API_BASE =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_BASE) ||
  "";

const CACHE_KEY = "habit-tracker:settings-cache";

function authHeaders(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const token = window.localStorage.getItem("access_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function getCachedSettings(): SettingsResponse | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(CACHE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SettingsResponse;
  } catch {
    return null;
  }
}

function cacheSettings(settings: SettingsResponse) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CACHE_KEY, JSON.stringify(settings));
}

export async function fetchSettings(): Promise<SettingsResponse> {
  const res = await fetch(`${API_BASE}/settings`, {
    method: "GET",
    headers: { ...authHeaders() },
  });
  if (!res.ok) {
    throw new Error(`Failed to load settings (${res.status})`);
  }
  const data = (await res.json()) as SettingsResponse;
  cacheSettings(data);
  return data;
}

export async function updateSettings(
  update: SettingsUpdate
): Promise<SettingsResponse> {
  const res = await fetch(`${API_BASE}/settings`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(update),
  });
  if (!res.ok) {
    throw new Error(`Failed to update settings (${res.status})`);
  }
  const data = (await res.json()) as SettingsResponse;
  cacheSettings(data);
  return data;
}

export async function resetSettings(): Promise<SettingsResponse> {
  const res = await fetch(`${API_BASE}/settings/reset`, {
    method: "POST",
    headers: { ...authHeaders() },
  });
  if (!res.ok) {
    throw new Error(`Failed to reset settings (${res.status})`);
  }
  const data = (await res.json()) as SettingsResponse;
  cacheSettings(data);
  return data;
}
