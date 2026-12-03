
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import { CartProvider } from "./context/CartContext";
import "./App.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
	    <Route path="/products" element={<Products />} />
	    <Route path="/products/:id" element={<ProductDetails />} />
	    <Route path="/cart" element={<Cart />} />
	    <Route path="/checkout" element={<Checkout />} />
	    <Route path="/order-success" element={<OrderSuccess />} />
            
	    <Route
              path="*"
              element={
                <main style={{ padding: "60px", textAlign: "center" }}>
                  <h1>Page Under Development</h1>
                  <p>This page is coming soon.</p>
                </main>
              }
            />
          </Routes>

          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
