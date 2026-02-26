import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useAppDispatch } from "../store";
import { addToCart } from "../store/slices/cart-slice";
import { ProductEvents, NavigationEvents } from "../analytics/domain-events";
import { useAnalytics } from "../hooks/useAnalytics";

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  const dispatch = useAppDispatch();
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    if (product) {
      trackEvent(ProductEvents.viewed(product.id, product.name));
    }
  }, [product, trackEvent]);

  if (!product) {
    return (
      <div style={styles.container}>
        <h2>Product not found</h2>
        <Link to="/products">Back to products</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ id: product.id, name: product.name, price: product.price, quantity: 1, image: product.image }));
    trackEvent(NavigationEvents.featureInteraction("product_detail", "add_to_cart"));
  };

  return (
    <div style={styles.container}>
      <Link to="/products" style={styles.back}>
        &larr; Back to Products
      </Link>

      <div style={styles.layout}>
        <img src={product.image} alt={product.name} style={styles.img} />
        <div>
          <span style={styles.category}>{product.category}</span>
          <h1 style={{ margin: "4px 0 8px" }}>{product.name}</h1>
          <p style={{ color: "#555" }}>{product.description}</p>
          <p style={styles.price}>${product.price.toFixed(2)}</p>
          <button style={styles.btn} onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 960, margin: "0 auto", padding: 24 },
  back: { color: "#6c63ff", textDecoration: "none", fontWeight: 500 },
  layout: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginTop: 24 },
  img: { width: "100%", borderRadius: 8 },
  category: { fontSize: 12, color: "#888", textTransform: "uppercase" },
  price: { fontSize: 28, fontWeight: 700 },
  btn: {
    padding: "12px 32px",
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer",
  },
};

export default ProductDetailPage;
