import { useState, useEffect } from "react";

const API_URL = "https://api.mydummyapi.com/users";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let ignore = false;

    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Server error: " + res.status);
        return res.json();
      })
      .then((data) => {
        if (!ignore) setUsers(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true; // cleanup
    };
  }, []);

  // Activity 1: delete
  const deleteUser = (id) => setUsers(users.filter((u) => u.id !== id));

  // Activity 2: favorite toggle
  const toggleFavorite = (id) => {
    setFavorites(
      favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]
    );
  };

  // Activity C: derived data (not state)
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  // Activity 3: derived selected user
  const selectedUser = users.find((u) => u.id === selectedId);

  // the four UI branches: loading -> error -> empty -> list
  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <div>
      <input
        type="text"
        placeholder="Search users by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: 8, marginBottom: 16, width: 280 }}
      />

      {filteredUsers.length === 0 && <p>No users match "{search}".</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredUsers.map((u) => (
          <li key={u.id} style={{ marginBottom: 12 }}>
            <strong>{u.name}</strong> - {u.email}
            <div style={{ marginLeft: 60, color: "gray" }}>{u.address}</div>
            <div style={{ marginLeft: 60 }}>
              <button onClick={() => toggleFavorite(u.id)}>
                {favorites.includes(u.id) ? "★ Favorite" : "☆ Favorite"}
              </button>{" "}
              <button onClick={() => setSelectedId(u.id)}>Details</button>{" "}
              <button onClick={() => deleteUser(u.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      {selectedUser && (
        <div style={{ border: "1px solid #999", padding: 12, marginTop: 16 }}>
          <h3>User Details</h3>
          <p>ID: {selectedUser.id}</p>
          <p>Name: {selectedUser.name}</p>
          <p>Email: {selectedUser.email}</p>
          <p>Address: {selectedUser.address}</p>
          <button onClick={() => setSelectedId(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default UserList;