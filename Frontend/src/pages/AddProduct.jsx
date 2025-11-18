import React from "react";

export default function AddProduct() {
  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Add New Product</h1>

      <form
        style={{
          maxWidth: "500px",
          backgroundColor: "#fff",
          padding: "24px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        {/* Product Name */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontWeight: "600" }}>Product Name</label>
          <input
            type="text"
            placeholder="Clay Pot, Fertilizer, Stand, etc."
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        {/* Price */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontWeight: "600" }}>Price (₹)</label>
          <input
            type="number"
            placeholder="Enter price"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        {/* Description */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontWeight: "600" }}>Description</label>
          <textarea
            rows="3"
            placeholder="Write product details..."
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          ></textarea>
        </div>

        {/* Image Upload */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontWeight: "600" }}>Product Image</label>
          <input
            type="file"
            style={{
              display: "block",
              marginTop: "8px",
            }}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "black",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
            marginTop: "10px",
          }}
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
