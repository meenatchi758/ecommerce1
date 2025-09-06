// src/App.js
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Navbar />
        <div className="container">
          <ProductList />
          <Cart />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
