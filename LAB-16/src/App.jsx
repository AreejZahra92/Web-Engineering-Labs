import { useState } from "react";
import TitleCounter from "./components/TitleCounter";
import Cart from "./components/Cart";
import UserList from "./components/UserList";
import MovieSearch from "./components/MovieSearch";

const pages = {
  "Activity A": TitleCounter,
  "Activity B": Cart,
  "Users (C + Practice)": UserList,
  "Homework": MovieSearch,
};

function App() {
  const [current, setCurrent] = useState("Activity A");
  const Page = pages[current];

  return (
    <div style={{ padding: 20 }}>
      <nav style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {Object.keys(pages).map((name) => (
          <button key={name} onClick={() => setCurrent(name)} disabled={name === current}>
            {name}
          </button>
        ))}
      </nav>
      <Page />
    </div>
  );
}

export default App;