import { useState } from "react";
import { Outlet } from "react-router";

export default function ProductsLayout() {
  const [category, setCategory] = useState("all");

  return (
    <section className="stack">
      <h1>Products</h1>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="all">All</option>
        <option value="Audio">Audio</option>
        <option value="Accessories">Accessories</option>
        <option value="Wearables">Wearables</option>
        <option value="Home">Home</option>
      </select>

      <Outlet context={{ category }} />
    </section>
  );
}
