import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  function handleAdd(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: Date.now(), text: trimmed, done: false }]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const visible = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <h2>Homework Task 1 — To-do App</h2>

      <form onSubmit={handleAdd} className="row">
        <input
          className="grow"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>

      <div className="row">
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f[0].toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="muted">No tasks here.</p>
      ) : (
        <ul className="list">
          {visible.map((t) => (
            <li key={t.id}>
              <input type="checkbox" checked={t.done} onChange={() => toggleTodo(t.id)} />
              <span className={`grow ${t.done ? "done-text" : ""}`}>{t.text}</span>
              <button type="button" onClick={() => deleteTodo(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}

      <p><strong>{remaining}</strong> {remaining === 1 ? "task" : "tasks"} remaining</p>
    </div>
  );
}

export default TodoApp;