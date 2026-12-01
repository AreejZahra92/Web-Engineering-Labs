import { useState } from "react";
import BrokenCounter from "./components/BrokenCounter";
import Counter from "./components/Counter";
import CounterActivity from "./components/CounterActivity";
import SearchBox from "./components/SearchBox";
import SignupForm from "./components/SignupForm";
import Catalogue from "./components/Catalogue";
import TodoApp from "./homework/TodoApp";
import MultiStepForm from "./homework/MultiStepForm";

const TABS = [
  { id: "warmup", label: "Warm-up", component: <BrokenCounter /> },
  { id: "counter", label: "Topic 1: useState", component: <Counter /> },
  { id: "activityA", label: "Activity A", component: <CounterActivity /> },
  { id: "search", label: "Topic 2: Controlled Input", component: <SearchBox /> },
  { id: "activityB", label: "Activity B", component: <SignupForm /> },
  { id: "catalogue", label: "Session Goal: Catalogue", component: <Catalogue /> },
  { id: "todo", label: "Homework 1", component: <TodoApp /> },
  { id: "multistep", label: "Homework 2", component: <MultiStepForm /> },
];

function App() {
  const [active, setActive] = useState("warmup");
  const current = TABS.find((t) => t.id === active);

  return (
    <div className="app">
      <header>
        <h1>Week 15 — State &amp; Events</h1>
        <p>Areej Zahra · 023-24-0232</p>
      </header>

      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={tab.id === active ? "active" : ""}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <section className="card">{current.component}</section>
    </div>
  );
}

export default App;