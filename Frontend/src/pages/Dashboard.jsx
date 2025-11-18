import React from "react";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: "1",
            minWidth: "200px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0, fontWeight: "600" }}>Your Plants</h3>
          <p style={{ marginTop: "8px", fontSize: "22px", fontWeight: "700" }}>
            3
          </p>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "200px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0, fontWeight: "600" }}>Your Products</h3>
          <p style={{ marginTop: "8px", fontSize: "22px", fontWeight: "700" }}>
            4
          </p>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "200px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ margin: 0, fontWeight: "600" }}>Swap Requests</h3>
          <p style={{ marginTop: "8px", fontSize: "22px", fontWeight: "700" }}>
            0
          </p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-3">Your Listed Plants</h2>
      <div
        style={{
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <p style={{ color: "#666" }}>No plants added yet.</p>
      </div>

      <h2 className="text-xl font-semibold mb-3">Your Listed Products</h2>
      <div
        style={{
          backgroundColor: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <p style={{ color: "#666" }}>No products added yet.</p>
      </div>
    </div>
  );
}
