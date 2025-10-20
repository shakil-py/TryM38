import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './component/navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <div
					className="w-10/12 mx-auto
					mt-2">
          <Navbar
				/>
          <Routes>
            <Route
					path="/"
					element={<Home
					/>}
				/>
            <Route
					path="/products"
					element={<Products
					/>}
				/>
            <Route
					path="/products/:id"
					element={<ProductDetail
					/>}
				/>
            <Route
					path="/cart"
					element={<CartPage
					/>}
				/>
            <Route
												path="/checkout"
												element={<Checkout
												/>}
											/>
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App
