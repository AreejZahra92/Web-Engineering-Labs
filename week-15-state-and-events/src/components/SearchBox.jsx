import { useState } from "react";

function SearchBox() {
  const [query, setQuery] = useState("");

  return (
    <>
      <h2>Topic 2 — Controlled Input</h2>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search…"
      />
      <br />
      <p>You typed: {query}</p>
    </>
  );
}

export default SearchBox;