import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="group relative overflow-hidden rounded-lg bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
      <div className="h-64 w-full overflow-hidden bg-gray-100">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
        <p className="mt-1 text-md text-gray-600">${product.price.toFixed(2)}</p>
      </div>
      <button onClick={() => addToCart(product)} className="absolute bottom-4 right-4 rounded-full border border-amber-500 bg-white px-4 py-2 text-sm font-semibold text-amber-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hover:bg-amber-500 hover:text-white">Add to Cart</button>
    </div>
  );
}

export default ProductCard;
