export default function ReviewList({ reviews = [] }) {
  if (!reviews || reviews.length === 0) {
    return <div style={{ opacity: 0.8 }}>No reviews</div>;
  }

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {reviews.map((r, i) => (
        <div key={i} style={{ background: "#111", padding: 12, borderRadius: 10, border: "1px solid #222" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <div style={{ fontWeight: 700 }}>{r.user || r.reviewerName || "User"}</div>
            <div style={{ opacity: 0.9 }}>★ {r.rating ?? r.stars ?? ""}</div>
          </div>
          <div style={{ opacity: 0.9 }}>{r.comment || r.body || r.review || ""}</div>
        </div>
      ))}
    </div>
  );
}
