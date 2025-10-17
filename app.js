import React, { useState } from "react";

function App() {
  const products = [
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Laptop", price: 50000, category: "Electronics" },
    { name: "Bag", price: 800, category: "Bags" },
  ];

  const [cat, setCat] = useState("All");
  const filtered =
    cat === "All" ? products : products.filter((p) => p.category === cat);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>🛍️ Product List</h2>

      <label>Filter by Category: </label>
      <select
        value={cat}
        onChange={(e) => setCat(e.target.value)}
        style={{ marginLeft: "10px", padding: "5px" }}
      >
        <option>All</option>
        <option>Stationery</option>
        <option>Bags</option>
        <option>Electronics</option>
      </select>

      <ul style={{ marginTop: "20px" }}>
        {filtered.map((p, i) => (
          <li key={i}>
            <strong>{p.name}</strong> — ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
