// src/components/Navbar.js
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import useCart from "../hooks/useCart";

export default function Navbar() {
  const { user, login, logout } = useContext(AuthContext);
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h1>🛍️ E-Commerce</h1>
      <div>
        <span>Cart ({cart.length})</span>
        {user ? (
          <>
            <span> | Welcome, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <button onClick={() => login("JohnDoe")}>Login</button>
        )}
      </div>
    </nav>
  );
}
