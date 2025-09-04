import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Cart() {
  const { items, increase, decrease, removeItem, total } = useCart();

  if (!items || items.length === 0) {
    return (
      <div>
        <div style={{ marginBottom: 12 }}>Your cart is empty</div>
        <Link to="/" style={{ color: "#4ea0ff" }}>Back to products</Link>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "2fr 1fr", alignItems: "start" }}>
      <div style={{ display: "grid", gap: 12 }}>
        {items.map(it => (
          <div key={it.id} style={{ display: "grid", gridTemplateColumns: "80px 1fr auto", gap: 12, padding: 12, background: "#121212", borderRadius: 12, border: "1px solid #222" }}>
            <img src={it.image} alt="" style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8 }} />
            <div>
              <div style={{ fontWeight: 700 }}>{it.title}</div>
              <div style={{ opacity: 0.8 }}>${it.price} each</div>
              <div style={{ marginTop: 8, display: "flex", gap: 8, alignItems: "center" }}>
                <button onClick={() => decrease(it.id)} disabled={it.quantity <= 1} style={{ padding: "4px 10px", borderRadius: 8, border: "1px solid #222", background: it.quantity <= 1 ? "#1a1a1a" : "#222", color: "#fff" }}>-</button>
                <div>{it.quantity}</div>
                <button onClick={() => increase(it.id)} style={{ padding: "4px 10px", borderRadius: 8, border: "1px solid #222", background: "#222", color: "#fff" }}>+</button>
                <button onClick={() => removeItem(it.id)} style={{ marginLeft: 8, padding: "4px 10px", borderRadius: 8, border: "1px solid #7a0000", background: "#2b0000", color: "#fff" }}>Remove</button>
              </div>
            </div>
            <div style={{ textAlign: "right", fontWeight: 700 }}>${(it.price * it.quantity).toFixed(2)}</div>
          </div>
        ))}
      </div>

      <aside style={{ position: "sticky", top: 16, background: "#121212", padding: 16, borderRadius: 12, border: "1px solid #222" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div>Subtotal</div>
          <div>${total.toFixed(2)}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div>Shipping</div>
          <div>$0.00</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18 }}>
          <div>Total</div>
          <div>${total.toFixed(2)}</div>
        </div>
        <button style={{ marginTop: 12, width: "100%", padding: "10px 12px", borderRadius: 10, border: "none", background: "#4ea0ff", color: "#000", fontWeight: 700 }}>
          Checkout
        </button>
      </aside>
    </div>
  );
}
