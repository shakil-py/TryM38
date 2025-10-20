import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

function CartPage() {
  const { cart } = useContext(CartContext);

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto mt-10 rounded-lg bg-white p-8 shadow-xl">
      <h1 className="mb-8 text-center text-4xl font-extrabold text-gray-800">Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center">
          <p className="text-xl text-gray-500">Your cart is currently empty.</p>
          <Link to="/products" className="mt-6 inline-block rounded-full bg-amber-500 px-8 py-3 font-bold text-white transition duration-300 hover:bg-amber-600">Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cart.map(item => (
              <div key={item.id} className="mb-6 flex items-center rounded-lg bg-gray-50 p-4 shadow-sm">
                <img src={item.image} alt={item.name} className="mr-6 h-24 w-24 rounded-lg object-cover" />
                <div className="flex-grow">
                  <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
                  <p className="text-md text-gray-600">${item.price.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                  <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="rounded-lg bg-gray-100 p-6 shadow-inner">
            <h2 className="mb-6 text-2xl font-bold text-gray-800">Order Summary</h2>
            <div className="flex justify-between">
              <p className="text-lg text-gray-700">Subtotal</p>
              <p className="text-lg font-semibold text-gray-800">${totalPrice.toFixed(2)}</p>
            </div>
            <div className="mt-4 flex justify-between border-t pt-4">
              <p className="text-xl font-bold">Total</p>
              <p className="text-xl font-bold text-amber-600">${totalPrice.toFixed(2)}</p>
            </div>
            <Link to="/checkout" className="mt-8 block w-full rounded-lg bg-amber-500 py-3 text-center font-bold text-white transition duration-300 hover:bg-amber-600">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
