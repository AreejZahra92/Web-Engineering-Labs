import { useState } from "react";
import "./App.css";

import Button from "./components/Button";
import TestimonialList from "./components/TestimonialList";
import FilterStrip from "./components/FilterStrip";
import ProductList from "./components/ProductList";

import { testimonials } from "./data/testimonials";
import { products } from "./data/products";

const categories = ["all", "input", "display", "accessory", "audio"];

export default function App() {
  const [category, setCategory] = useState("all");

  // filter BEFORE .map()
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  function handleAddToCart(title) {
    alert("Added " + title);
  }

  return (
    <main className="container">
      <h1>Week 14 Homework — Props, Lists & Conditionals</h1>

      {/* ---------- TASK 1 ---------- */}
      <section className="section">
        <h2>Task 1 — Reusable Button (8 variations)</h2>
        <div className="button-row">
          <Button label="Primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Danger" variant="danger" />
          <Button label="Small" size="sm" />
          <Button label="Large Secondary" variant="secondary" size="lg" />
          <Button label="Save" icon="💾" />
          <Button label="Disabled" disabled />
          <Button
            label="Delete"
            variant="danger"
            size="lg"
            icon="🗑️"
            title="Uses ...rest for title + onClick"
            onClick={() => alert("Delete clicked")}
          />
        </div>
      </section>

      {/* ---------- TASK 2 ---------- */}
      <section className="section">
        <h2>Task 2 — Testimonials</h2>
        <TestimonialList items={testimonials} />
      </section>

      {/* ---------- TASK 4 ---------- */}
      <section className="section">
        <h2>Task 4 — Filter Strip</h2>
        <FilterStrip
          categories={categories}
          active={category}
          onChange={setCategory}
        />
        <p className="count">
          Showing {filteredProducts.length} of {products.length} products
        </p>
        <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
      </section>
    </main>
  );
}