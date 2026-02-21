import React from "react";

function FilterBar({ category, setCategory, stock, setStock }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <select
        className="border p-2 rounded-md"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Home">Home</option>
      </select>

      <select
        className="border p-2 rounded-md"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      >
        <option value="All">All Stock</option>
        <option value="InStock">In Stock</option>
        <option value="OutStock">Out of Stock</option>
      </select>
    </div>
  );
}

export default FilterBar;