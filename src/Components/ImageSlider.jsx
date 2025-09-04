import { useState } from "react";

export default function ImageSlider({ images = [] }) {
  const [index, setIndex] = useState(0);
  const safe = images && images.length > 0 ? images : [""];
  const prev = () => setIndex(i => (i - 1 + safe.length) % safe.length);
  const next = () => setIndex(i => (i + 1) % safe.length);

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ position: "relative", background: "#0b0b0b", borderRadius: 12, overflow: "hidden", aspectRatio: "1/1" }}>
        {safe[0] !== "" && <img src={safe[index]} alt="" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />}
        <button onClick={prev} style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", padding: "6px 10px", borderRadius: 8, background: "#222", color: "#fff", border: "none" }}>‹</button>
        <button onClick={next} style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", padding: "6px 10px", borderRadius: 8, background: "#222", color: "#fff", border: "none" }}>›</button>
      </div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto" }}>
        {safe.map((s, i) => (
          <button key={i} onClick={() => setIndex(i)} style={{ padding: 0, border: i === index ? "2px solid #4ea0ff" : "2px solid #222", borderRadius: 8, background: "transparent" }}>
            {s && <img src={s} alt="" style={{ width: 64, height: 64, objectFit: "cover", display: "block", borderRadius: 6 }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
