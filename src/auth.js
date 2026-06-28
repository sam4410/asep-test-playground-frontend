// Simple authentication helper for the frontend.
// It communicates with the FastAPI auth endpoints:
// POST /token   -> returns {access_token, refresh_token}
// POST /refresh -> returns new {access_token, refresh_token}

const API_BASE = "/api/v1";

// In-memory storage for the access token (used for immediate requests)
let accessToken = null;

// Persist refresh token in localStorage (long‑lived)
const REFRESH_TOKEN_KEY = "refresh_token";

export function getAccessToken() {
  return accessToken;
}

export function setAccessToken(token) {
  accessToken = token;
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setRefreshToken(token) {
  if (token) {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
}

export async function login(email, password) {
  const resp = await fetch(`${API_BASE}/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username: email, password }),
  });
  if (!resp.ok) {
    const err = await resp.json();
    throw new Error(err.detail || "Login failed");
  }
  const data = await resp.json();
  setAccessToken(data.access_token);
  setRefreshToken(data.refresh_token);
  return data;
}

export async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    throw new Error("No refresh token available");
  }
  const resp = await fetch(`${API_BASE}/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });
  if (!resp.ok) {
    // Refresh failed – clear stored tokens
    setAccessToken(null);
    setRefreshToken(null);
    const err = await resp.json();
    throw new Error(err.detail || "Token refresh failed");
  }
  const data = await resp.json();
  setAccessToken(data.access_token);
  setRefreshToken(data.refresh_token);
  return data;
}

export async function authFetch(url, options = {}) {
  // Ensure we have a valid access token, refresh if needed
  if (!accessToken) {
    await refreshAccessToken().catch(() => {});
  }
  const headers = {
    ...(options.headers || {}),
    Authorization: `Bearer ${accessToken}`,
  };
  const resp = await fetch(url, { ...options, headers });
  if (resp.status === 401) {
    // Try once to refresh and retry
    try {
      await refreshAccessToken();
      headers.Authorization = `Bearer ${accessToken}`;
      return await fetch(url, { ...options, headers });
    } catch {
      // Give up
      throw new Error("Unauthorized");
    }
  }
  return resp;
}
