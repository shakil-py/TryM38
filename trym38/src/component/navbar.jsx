import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav
			className="sticky
			top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div
			className="container
			mx-auto flex h-16 items-center justify-between px-4">
        <div
			className="text-2xl
			font-bold text-gray-800">
          <Link
			to="/"
		>
			Brand
		</Link>
        </div>
        <ul
			className="flex
			items-center space-x-8">
          <li>
            <Link
			to="/"
			className="font-semibold
			text-gray-600 transition-colors duration-300 hover:text-amber-500"
		>
			Home
		</Link>
          </li>
          <li>
            <Link
			to="/products"
			className="font-semibold
			text-gray-600 transition-colors duration-300 hover:text-amber-500"
		>
			Products
		</Link>
          </li>
          <li>
            <Link
			to="/cart"
			className="font-semibold
			text-gray-600 transition-colors duration-300 hover:text-amber-500"
		>
			Cart
		</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
function Cart() {
    return (
        <div>
            <h1>Cart</h1>
        </div>
    )
}
export default Navbar;

