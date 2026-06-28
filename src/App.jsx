import React, { useEffect, useState } from "react";
import Login from "./Login";
import { getAccessToken, authFetch, setAccessToken } from "./auth";
import ProductList from "./ProductList";

// Example protected component that fetches projects (admin only)
function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    authFetch("/api/v1/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load projects");
        return res.json();
      })
      .then(setProjects)
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <div>Error: {error}</div>;
  return (
    <div>
      <h3>Projects</h3>
      <ul>
        {projects.map((p) => (
          <li key={p.id}>
            {p.name} - {p.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!getAccessToken());

  // On mount, try to refresh token if we have a refresh token stored
  useEffect(() => {
    if (!loggedIn) {
      // Attempt silent refresh
      import("./auth").then(({ refreshAccessToken }) => {
        refreshAccessToken()
          .then(() => setLoggedIn(true))
          .catch(() => setLoggedIn(false));
      });
    }
  }, [loggedIn]);

  const handleLogout = () => {
    setAccessToken(null);
    localStorage.removeItem("refresh_token");
    setLoggedIn(false);
  };

  return (
    <div style={{ padding: "2rem" }}>
      {loggedIn ? (
        <>
          <button onClick={handleLogout}>Logout</button>
          {/* Replace Projects with the new ProductList component */}
          <ProductList />
        </>
      ) : (
        <Login onLoginSuccess={() => setLoggedIn(true)} />
      )}
    </div>
  );
}
