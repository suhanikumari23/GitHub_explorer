function SearchBar({ username, setUsername }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        aria-label="GitHub username"
      />
    </div>
  );
}

export default SearchBar;