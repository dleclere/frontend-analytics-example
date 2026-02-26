import React from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store";
import { logout } from "../store/slices/auth-slice";
import { CartItem } from "../store/slices/cart-slice";
import { NavigationEvents } from "../analytics/domain-events";
import { useAnalytics } from "../hooks/useAnalytics";

const Navbar: React.FC = () => {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const cartCount = useAppSelector((s) => s.cart.items.reduce((sum: number, i: CartItem) => sum + i.quantity, 0));
  const dispatch = useAppDispatch();
  const { trackEvent } = useAnalytics();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>
        AnalyticsDemo
      </Link>

      <div style={styles.links}>
        <Link
          to="/products"
          style={styles.link}
          onClick={() => trackEvent(NavigationEvents.ctaClicked("nav_products", "navbar"))}
        >
          Products
        </Link>

        <Link to="/cart" style={styles.link}>
          Cart ({cartCount})
        </Link>

        {isAuthenticated ? (
          <>
            <span style={styles.user}>{user?.name}</span>
            <button style={styles.btn} onClick={() => dispatch(logout())}>
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={styles.link}
            onClick={() => trackEvent(NavigationEvents.ctaClicked("nav_login", "navbar"))}
          >
            Login
          </Link>
        )}

        <Link to="/analytics-dashboard" style={{ ...styles.link, color: "#6c63ff" }}>
          Analytics Dashboard
        </Link>
      </div>
    </nav>
  );
};

const styles: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    background: "#1a1a2e",
    color: "#fff",
  },
  brand: { color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 20 },
  links: { display: "flex", gap: 16, alignItems: "center" },
  link: { color: "#e0e0e0", textDecoration: "none" },
  user: { color: "#aaa", fontSize: 14 },
  btn: {
    background: "transparent",
    border: "1px solid #e0e0e0",
    color: "#e0e0e0",
    padding: "4px 12px",
    borderRadius: 4,
    cursor: "pointer",
  },
};

export default Navbar;
