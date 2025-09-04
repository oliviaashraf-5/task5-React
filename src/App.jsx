import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import { useCart } from "./context/CartContext.jsx";

export default function App() {
  const { count } = useCart();

  return (
    <div style={{ minHeight: "100vh", background: "#0f1113", color: "#fff", fontFamily: "Inter, system-ui, Arial" }}>
      <header style={{ display: "flex", gap: 16, alignItems: "center", padding: 16, borderBottom: "1px solid #222" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: 18 }}>
          Store
        </Link>
        <nav style={{ marginLeft: "auto" }}>
          <Link to="/cart" style={{ color: "#fff", textDecoration: "none" }}>
            Cart ({count})
          </Link>
        </nav>
      </header>

      <main style={{ padding: 16, maxWidth: 1200, margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </div>
  );
}
