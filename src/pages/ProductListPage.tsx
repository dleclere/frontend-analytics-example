import React, { useState, useEffect } from "react";
import { products as allProducts } from "../data/products";
import ProductCard from "../components/ProductCard";
import { ProductEvents } from "../analytics/domain-events";
import { useAnalytics } from "../hooks/useAnalytics";
import { journeys, JourneyNames } from "../analytics/domain-events/journeys";

const categories = ["All", ...Array.from(new Set(allProducts.map((p) => p.category)))];

const ProductListPage: React.FC = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { trackEvent } = useAnalytics();

  // Start a "product discovery" journey when the user lands on this page
  const [journeyId, setJourneyId] = useState<string | null>(null);

  useEffect(() => {
    const j = journeys.start(JourneyNames.PRODUCT_DISCOVERY);
    setJourneyId(j.id);
    return () => {
      // If they navigate away without completing, abandon the journey
      if (j.id && journeys.get(j.id)) {
        journeys.abandon(j.id, "navigated_away");
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = allProducts.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearch = (q: string) => {
    setSearch(q);
    if (q.length > 2) {
      const count = allProducts.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).length;
      trackEvent(ProductEvents.searched(q, count));
      if (journeyId) journeys.step(journeyId, "searched", { query: q });
    }
  };

  const handleFilter = (cat: string) => {
    setCategory(cat);
    trackEvent(ProductEvents.filtered("category", cat));
    if (journeyId) journeys.step(journeyId, "filtered", { category: cat });
  };

  return (
    <div style={styles.container}>
      <h1>Products</h1>

      <div style={styles.controls}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          style={styles.search}
        />
        <div style={styles.filters}>
          {categories.map((c) => (
            <button
              key={c}
              style={c === category ? { ...styles.filterBtn, ...styles.active } : styles.filterBtn}
              onClick={() => handleFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.grid}>
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && <p style={{ textAlign: "center", color: "#888" }}>No products found.</p>}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 960, margin: "0 auto", padding: 24 },
  controls: { marginBottom: 24 },
  search: { width: "100%", padding: 12, fontSize: 16, borderRadius: 6, border: "1px solid #ccc", boxSizing: "border-box" },
  filters: { display: "flex", gap: 8, marginTop: 12 },
  filterBtn: {
    padding: "6px 16px",
    borderRadius: 20,
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
    fontSize: 13,
  },
  active: { background: "#6c63ff", color: "#fff", borderColor: "#6c63ff" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 },
};

export default ProductListPage;
