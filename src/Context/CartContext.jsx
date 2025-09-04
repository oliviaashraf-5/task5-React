import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext();

function reducer(state, action) {
  if (action.type === "SET") {
    return { items: action.payload };
  }
  if (action.type === "ADD") {
    const { product, qty } = action.payload;
    const idx = state.items.findIndex(i => i.id === product.id);
    if (idx !== -1) {
      const items = state.items.slice();
      items[idx] = { ...items[idx], quantity: Math.min(items[idx].quantity + qty, product.stock ?? 999999) };
      return { items };
    }
    const newItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.images?.[0] || product.thumbnail || "",
      stock: product.stock ?? 999999,
      quantity: Math.min(qty, product.stock ?? qty)
    };
    return { items: [...state.items, newItem] };
  }
  if (action.type === "INCREASE") {
    return { items: state.items.map(i => i.id === action.payload ? { ...i, quantity: Math.min(i.quantity + 1, i.stock) } : i) };
  }
  if (action.type === "DECREASE") {
    return { items: state.items.map(i => i.id === action.payload ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i) };
  }
  if (action.type === "REMOVE") {
    return { items: state.items.filter(i => i.id !== action.payload) };
  }
  return state;
}

export function CartProvider({ children }) {
  const stored = typeof window !== "undefined" ? window.localStorage.getItem("cart_items") : null;
  const initial = { items: stored ? JSON.parse(stored) : [] };
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    window.localStorage.setItem("cart_items", JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product, qty = 1) => dispatch({ type: "ADD", payload: { product, qty } });
  const increase = id => dispatch({ type: "INCREASE", payload: id });
  const decrease = id => dispatch({ type: "DECREASE", payload: id });
  const removeItem = id => dispatch({ type: "REMOVE", payload: id });

  const total = useMemo(() => state.items.reduce((s, i) => s + i.price * i.quantity, 0), [state.items]);
  const count = useMemo(() => state.items.reduce((s, i) => s + i.quantity, 0), [state.items]);

  return (
    <CartContext.Provider value={{ items: state.items, addToCart, increase, decrease, removeItem, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
