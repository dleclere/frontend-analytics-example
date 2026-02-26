import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../data/products";
import { useAppDispatch } from "../store";
import { addToCart } from "../store/slices/cart-slice";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      })
    );
  };

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.img} />
      <div style={styles.body}>
        <span style={styles.category}>{product.category}</span>
        <Link to={`/products/${product.id}`} style={styles.title}>
          {product.name}
        </Link>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <button style={styles.btn} onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    border: "1px solid #e0e0e0",
    borderRadius: 8,
    overflow: "hidden",
    background: "#fff",
    transition: "box-shadow 0.2s",
  },
  img: { width: "100%", height: 200, objectFit: "cover" },
  body: { padding: 16 },
  category: { fontSize: 12, color: "#888", textTransform: "uppercase" },
  title: { display: "block", fontSize: 18, fontWeight: 600, color: "#333", textDecoration: "none", margin: "4px 0" },
  price: { fontSize: 20, fontWeight: 700, color: "#2d2d2d", margin: "8px 0" },
  btn: {
    width: "100%",
    padding: "10px 0",
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    fontSize: 14,
    cursor: "pointer",
  },
};

export default ProductCard;
