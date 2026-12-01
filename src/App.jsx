import { useState, useEffect, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = useCallback(async (name) => {
    if (!name.trim()) return;

    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(name.trim())}`
      );

      if (!response.ok) {
        throw new Error(
          response.status === 404
            ? "User not found. Try another username."
            : "Unable to fetch data. Please try again."
        );
      }

      const data = await response.json();
      setUser(data);

    } catch (err) {
      setError(err.message || "Network error. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!username.trim()) {
      setUser(null);
      setError("");
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      searchUser(username);
    }, 500);

    return () => clearTimeout(timer);
  }, [username, searchUser]);

  return (
    <div className="app">
      <h1>GitHub Explorer</h1>
      <p>Discover GitHub profiles easily</p>

      <SearchBar
        username={username}
        setUsername={setUsername}
      />

      {loading && <p>Loading profile...</p>}

      {error && <p className="error">{error}</p>}

      {user && <UserCard user={user} />}
    </div>
  );
}

export default App;