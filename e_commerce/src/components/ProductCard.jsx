import React from 'react'

function ProductCard({product}) {
  return (
   <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition duration-300">
      <h2 className="text-lg font-semibold">{product.name}</h2>
      <p className="text-gray-500 text-sm">{product.category}</p>
      <p className="text-indigo-600 font-bold mt-2">₹{product.price}</p>

      <span
        className={`inline-block mt-3 px-3 py-1 text-xs font-semibold rounded-full ${
          product.inStock
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {product.inStock ? "In Stock" : "Out of Stock"}
      </span>
    </div>
  );
}

export default ProductCard;