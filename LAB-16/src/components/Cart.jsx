import { useState } from "react";

function Cart() {
  const [items, setItems] = useState([]);

  // calculated during render, no useEffect, no extra state
  const total = items.reduce((s, i) => s + i.price, 0);
  const isEmpty = items.length === 0;

  const addItem = () => {
    setItems([
      ...items,
      { id: Date.now(), name: "Item " + (items.length + 1), price: 100 },
    ]);
  };

  return (
    <div>
      <h2>Cart</h2>
      <button onClick={addItem}>Add item</button>{" "}
      <button onClick={() => setItems([])}>Clear</button>

      {isEmpty ? (
        <p>Cart is empty</p>
      ) : (
        <ul>
          {items.map((i) => (
            <li key={i.id}>{i.name} - Rs {i.price}</li>
          ))}
        </ul>
      )}

      <h3>Total: Rs {total}</h3>
    </div>
  );
}

export default Cart;