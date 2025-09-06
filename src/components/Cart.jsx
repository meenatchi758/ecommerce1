// src/components/Cart.js
import useCart from "../hooks/useCart";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Cart() {
  const { cart, removeItem, clearCart } = useCart();
  const { user } = useContext(AuthContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart">
      <h2>🛒 Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              {item.title} x {item.qty} = ${(item.price * item.qty).toFixed(2)}
              <button onClick={() => removeItem(item.id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total.toFixed(2)}</h3>
      <button onClick={clearCart}>Clear Cart</button>
      <br />
      {user ? (
        <button>✅ Checkout</button>
      ) : (
        <p>⚠️ Please login to checkout</p>
      )}
    </div>
  );
}
