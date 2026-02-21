import React, { useState } from "react";
import productsData from "./data";
import ProductCard from "./components/ProductCard";
import FilterBar from "./components/FilterBar";

function App() {
  const [category, setCategory] = useState("All");
  const [stock, setStock] = useState("All");

  const filteredProducts = productsData.filter((product) => {
    const categoryMatch =
      category === "All" || product.category === category;

    const stockMatch =
      stock === "All" ||
      (stock === "InStock" && product.inStock) ||
      (stock === "OutStock" && !product.inStock);

    return categoryMatch && stockMatch;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        🛍️ Product Dashboard
      </h1>

      <FilterBar
        category={category}
        setCategory={setCategory}
        stock={stock}
        setStock={setStock}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;