// Frontend authentication utilities.
// Handles login, token storage, automatic token refresh, and authenticated fetch.

const API_BASE = ""; // Adjust if API is hosted elsewhere

// Keys used in localStorage
const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

/** Store tokens securely (localStorage for simplicity). */
export function setTokens({ access_token, refresh_token }) {
  localStorage.setItem(ACCESS_TOKEN_KEY, access_token);
  localStorage.setItem(REFRESH_TOKEN_KEY, refresh_token);
}

/** Retrieve stored tokens. */
export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

/** Clear stored tokens (e.g., on logout). */
export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/** Perform login against the backend. */
export async function login(email, password) {
  const form = new URLSearchParams();
  form.append("username", email);
  form.append("password", password);

  const resp = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: form,
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.detail || "Login failed");
  }

  const data = await resp.json();
  setTokens(data);
  return data;
}

/** Refresh the access token using the stored refresh token. */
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
    clearTokens();
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.detail || "Token refresh failed");
  }

  const data = await resp.json();
  setTokens(data);
  return data.access_token;
}

/** Wrapper around fetch that adds Authorization header and handles token refresh. */
export async function authFetch(input, init = {}) {
  let accessToken = getAccessToken();

  // Ensure we have an access token; try refresh if missing.
  if (!accessToken) {
    try {
      accessToken = await refreshAccessToken();
    } catch (e) {
      // Propagate error to caller (e.g., redirect to login)
      throw e;
    }
  }

  const authHeaders = {
    Authorization: `Bearer ${accessToken}`,
    ...(init.headers || {}),
  };

  const response = await fetch(input, { ...init, headers: authHeaders });

  // If unauthorized, attempt a single token refresh and retry.
  if (response.status === 401) {
    try {
      accessToken = await refreshAccessToken();
      const retryHeaders = {
        Authorization: `Bearer ${accessToken}`,
        ...(init.headers || {}),
      };
      return await fetch(input, { ...init, headers: retryHeaders });
    } catch (e) {
      clearTokens();
      throw e;
    }
  }

  return response;
}

/** Simple logout helper. */
export function logout() {
  clearTokens();
}