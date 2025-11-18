export default function ProductCard({ product }) {
  return (
    <div
      style={{
        width: "260px",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        backgroundColor: "#fff",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "180px",
          backgroundColor: "#ddd",
        }}
      >
        {/* Placeholder image */}
      </div>

      <div style={{ padding: "12px 15px" }}>
        <h2
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: "600",
          }}
        >
          {product.name}
        </h2>

        <p
          style={{
            marginTop: "6px",
            fontSize: "14px",
            color: "#666",
          }}
        >
          ₹{product.price}
        </p>

        <button
          style={{
            marginTop: "12px",
            padding: "8px 12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "black",
            color: "white",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          View Product
        </button>
      </div>
    </div>
  );
}
