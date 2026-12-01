import { useState, useEffect } from "react";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Effect 1: wait 500ms after the user stops typing
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 500);
    return () => clearTimeout(timer); // cleanup cancels the old timer
  }, [query]);

  // Effect 2: fetch only when the debounced value changes
  useEffect(() => {
    if (!debouncedQuery) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(
      "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(debouncedQuery),
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Request failed: " + res.status);
        return res.json();
      })
      .then((data) => setResults(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort(); // cleanup cancels the old request
  }, [debouncedQuery]);

  let content;
  if (!debouncedQuery) content = <p>Start typing to search for a movie or show.</p>;
  else if (loading) content = <p>Loading...</p>;
  else if (error) content = <p style={{ color: "red" }}>Error: {error}</p>;
  else if (results.length === 0) content = <p>No results found for "{debouncedQuery}".</p>;
  else
    content = (
      <ul style={{ listStyle: "none", padding: 0 }}>
        {results.map(({ show }) => (
          <li key={show.id} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            {show.image && <img src={show.image.medium} alt={show.name} width={60} />}
            <div>
              <strong>{show.name}</strong>
              <div>{show.premiered || "Date unknown"}</div>
              <div>Rating: {show.rating?.average ?? "N/A"}</div>
            </div>
          </li>
        ))}
      </ul>
    );

  return (
    <div>
      <h2>Movie Search</h2>
      <input
        type="text"
        placeholder="Search movies/shows..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: 8, width: 280, marginBottom: 16 }}
      />
      {content}
    </div>
  );
}

export default MovieSearch;