// Frontend authentication helper module.
// Stores JWT access and refresh tokens in memory (not persisted across reloads).
// Provides a fetch wrapper that automatically adds the Authorization header
// and attempts token refresh on 401 responses.

let accessToken = null;
let refreshToken = null;

// Flag/promise to avoid parallel refreshes
let refreshing = false;
let refreshPromise = null;

/** Helper to call the backend login endpoint and store tokens. */
export async function login(email, password) {
  const resp = await fetch("/api/v1/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.detail || "Login failed");
  }

  const data = await resp.json();
  // Expected shape: { access_token, refresh_token, token_type }
  accessToken = data.access_token;
  refreshToken = data.refresh_token;
}

/** Clears stored tokens – can be used on logout or auth failure. */
export function logout() {
  accessToken = null;
  refreshToken = null;
}

/** Internal: request a new access token using the stored refresh token. */
async function requestRefresh() {
  if (!refreshToken) {
    throw new Error("No refresh token available");
  }

  const resp = await fetch("/api/v1/refresh", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  if (!resp.ok) {
    // Refresh failed – clear tokens and propagate error
    logout();
    const err = await resp.json().catch(() => ({}));
    throw new Error(err.detail || "Token refresh failed");
  }

  const data = await resp.json();
  accessToken = data.access_token;
  refreshToken = data.refresh_token;
}

/** Ensures a valid access token, refreshing it if needed. */
async function getValidAccessToken() {
  if (accessToken) {
    return accessToken;
  }
  // No access token – try to refresh
  if (!refreshToken) {
    throw new Error("Not authenticated");
  }
  await refreshTokens();
  return accessToken;
}

/** Refresh tokens with concurrency guard. */
async function refreshTokens() {
  if (refreshing) {
    // If a refresh is already in progress, return the existing promise.
    return refreshPromise;
  }
  refreshing = true;
  refreshPromise = requestRefresh()
    .catch((e) => {
      // Propagate error after cleanup
      throw e;
    })
    .finally(() => {
      refreshing = false;
      refreshPromise = null;
    });
  return refreshPromise;
}

/** Wrapper around fetch that adds auth header and handles automatic refresh. */
export async function authFetch(input, init = {}) {
  // Ensure we have a token before the first request
  const token = await getValidAccessToken();
  const authHeaders = {
    Authorization: `Bearer ${token}`,
  };

  const mergedInit = {
    ...init,
    headers: {
      ...(init.headers || {}),
      ...authHeaders,
    },
  };

  let response = await fetch(input, mergedInit);

  // If unauthorized, attempt a token refresh once and retry
  if (response.status === 401) {
    try {
      await refreshTokens();
    } catch (e) {
      // Refresh failed – propagate original 401 response
      return response;
    }
    // Retry with new token
    const newToken = accessToken;
    const retryInit = {
      ...init,
      headers: {
        ...(init.headers || {}),
        Authorization: `Bearer ${newToken}`,
      },
    };
    response = await fetch(input, retryInit);
  }

  return response;
}

/** Exported getters for components that may need token info (e.g., role checks). */
export function getAccessToken() {
  return accessToken;
}

export function getRefreshToken() {
  return refreshToken;
}
