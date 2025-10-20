import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../component/ProductCard';

function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="py-24 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900">Less is More</h1>
        <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">Discover our curated collection of high-quality, minimalist products designed to simplify and elevate your life.</p>
        <Link to="/products" className="mt-8 inline-block rounded-full border border-amber-500 px-8 py-3 font-semibold text-amber-500 transition-colors duration-300 hover:bg-amber-500 hover:text-white">Shop Now</Link>
      </div>

      {/* Featured Products Section */}
      <div className="mt-16">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-gray-800">Featured Products</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
