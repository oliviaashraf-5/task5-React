import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ImageSlider from "../components/ImageSlider.jsx";
import ReviewList from "../components/ReviewList.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    let ignore = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        if (!ignore) {
          setProduct(data);
          setReviews(Array.isArray(data.reviews) ? data.reviews : []);
        }
        try {
          const rres = await fetch(`https://dummyjson.com/products/${id}/reviews`);
          const rdata = await rres.json();
          if (!ignore && Array.isArray(rdata.reviews) && rdata.reviews.length > 0) setReviews(rdata.reviews);
        } catch (e) {}
      } catch (e) {
        if (!ignore) setProduct(null);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  const handleAdd = () => {
    const n = Math.max(1, Math.min(qty, product.stock ?? 999999));
    addToCart(product, n);
  };

  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "1fr", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "grid", gap: 24, gridTemplateColumns: "1fr 1fr" }}>
        <ImageSlider images={product.images || []} />
        <div style={{ display: "grid", gap: 12 }}>
          <h1 style={{ margin: 0 }}>{product.title}</h1>
          <div style={{ opacity: 0.9 }}>{product.description}</div>
          <div style={{ display: "grid", gap: 6 }}>
            <div>Brand: {product.brand}</div>
            <div>Category: {product.category}</div>
            <div>Rating: {product.rating}</div>
            <div>Stock: {product.stock}</div>
            <div style={{ fontSize: 24, fontWeight: 800 }}>${product.price}</div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button onClick={() => setQty(q => Math.max(1, q - 1))} disabled={qty <= 1} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #222", background: qty <= 1 ? "#1b1b1b" : "#222", color: "#fff" }}>-</button>
            <input
              type="number"
              value={qty}
              min={1}
              max={product.stock ?? 999999}
              onChange={e => setQty(() => {
                const v = parseInt(e.target.value || "1", 10);
                if (Number.isNaN(v)) return 1;
                return Math.max(1, Math.min(v, product.stock ?? v));
              })}
              style={{ width: 72, padding: 8, borderRadius: 8, border: "1px solid #222", background: "#0d0d0d", color: "#fff" }}
            />
            <button onClick={() => setQty(q => Math.min((product.stock ?? 999999), q + 1))} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #222", background: "#222", color: "#fff" }}>+</button>
            <button onClick={handleAdd} style={{ marginLeft: 12, padding: "8px 16px", borderRadius: 10, border: "none", background: "#4ea0ff", color: "#000", fontWeight: 700 }}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <section>
        <h2 style={{ margin: "8px 0 16px" }}>Reviews</h2>
        <ReviewList reviews={reviews} />
      </section>
    </div>
  );
}
