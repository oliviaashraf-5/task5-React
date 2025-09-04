import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/products?limit=30");
        const data = await res.json();
        if (!ignore) setProducts(data.products || []);
      } catch (e) {
        if (!ignore) setProducts([]);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  if (loading) return <div>Loading products...</div>;

  if (products.length === 0) return <div>No products found</div>;

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {products.map(p => (
          <Link key={p.id} to={`/product/${p.id}`} style={{ textDecoration: "none", color: "#fff" }}>
            <div style={{ background: "#121212", padding: 12, borderRadius: 12, border: "1px solid #222", display: "grid", gap: 8 }}>
              <img src={p.thumbnail} alt="" style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", borderRadius: 8 }} />
              <div style={{ fontWeight: 700 }}>{p.title}</div>
              <div style={{ opacity: 0.85 }}>${p.price}</div>
              <div style={{ opacity: 0.7, fontSize: 13 }}>{p.brand} · {p.category}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
