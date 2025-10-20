import React from 'react';
import { products } from '../data/products';
import ProductCard from '../component/ProductCard';

function Products() {
  return (
    <div>
      <h1 className="my-8 text-center text-3xl font-bold">Our Products</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
