import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 1500 },
  { id: 2, name: "Mechanical Keyboard", category: "Electronics", price: 6500 },
  { id: 3, name: "Notebook", category: "Stationery", price: 250 },
  { id: 4, name: "Gel Pen Pack", category: "Stationery", price: 400 },
  { id: 5, name: "Water Bottle", category: "Accessories", price: 900 },
  { id: 6, name: "Backpack", category: "Accessories", price: 3500 },
];

const CATEGORIES = ["All", "Electronics", "Stationery", "Accessories"];

function Catalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const visible = PRODUCTS.filter((p) => {
    const matchesText = p.name.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesText && matchesCategory;
  });

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div>
      <h2>Session Goal — Interactive Catalogue</h2>

      <div className="row">
        <input
          type="search"
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="muted">No products match your search.</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <div key={p.id} className="product">
              <strong>{p.name}</strong>
              <p className="muted">{p.category}</p>
              <p>Rs. {p.price}</p>
              <button type="button" onClick={() => addToCart(p)}>Add to cart</button>
            </div>
          ))}
        </div>
      )}

      <h3>Cart ({totalItems} items)</h3>
      {cart.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <ul className="list">
          {cart.map((item) => (
            <li key={item.id}>
              <span className="grow">{item.name} × {item.qty}</span>
              <span>Rs. {item.qty * item.price}</span>
              <button type="button" onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <p><strong>Total: Rs. {totalPrice}</strong></p>
    </div>
  );
}

export default Catalogue;