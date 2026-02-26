import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store";
import { removeFromCart, updateQuantity, CartItem } from "../store/slices/cart-slice";
import { startCheckout } from "../store/slices/checkout-slice";

const CartPage: React.FC = () => {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const total = items.reduce((sum: number, i: CartItem) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => {
    dispatch(startCheckout());
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div style={styles.container}>
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products" style={styles.link}>
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>Your Cart</h1>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Product</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Qty</th>
            <th style={styles.th}>Subtotal</th>
            <th style={styles.th}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item: CartItem) => (
            <tr key={item.id}>
              <td style={styles.td}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <img src={item.image} alt={item.name} style={{ width: 48, height: 48, borderRadius: 4, objectFit: "cover" }} />
                  {item.name}
                </div>
              </td>
              <td style={styles.td}>${item.price.toFixed(2)}</td>
              <td style={styles.td}>
                <select
                  value={item.quantity}
                  onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
                  style={styles.select}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </td>
              <td style={styles.td}>${(item.price * item.quantity).toFixed(2)}</td>
              <td style={styles.td}>
                <button style={styles.removeBtn} onClick={() => dispatch(removeFromCart(item.id))}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={styles.footer}>
        <p style={styles.total}>Total: ${total.toFixed(2)}</p>
        <button style={styles.checkoutBtn} onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 960, margin: "0 auto", padding: 24 },
  link: { color: "#6c63ff" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: 16 },
  th: { textAlign: "left", padding: "8px 12px", borderBottom: "2px solid #e0e0e0", fontSize: 13, color: "#888" },
  td: { padding: "12px", borderBottom: "1px solid #f0f0f0" },
  select: { padding: "4px 8px", borderRadius: 4, border: "1px solid #ccc" },
  removeBtn: { background: "none", border: "none", color: "#e53e3e", cursor: "pointer", fontSize: 13 },
  footer: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 24, marginTop: 24 },
  total: { fontSize: 22, fontWeight: 700 },
  checkoutBtn: {
    padding: "12px 32px",
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer",
  },
};

export default CartPage;
