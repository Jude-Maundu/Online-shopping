import React from "react";

const ProductPage = () => {
  const product = {
    name: "Wireless Headphones",
    price: "$199",
    description: "Experience high-quality sound with total freedom. These wireless headphones deliver immersive audio, long battery life, and all-day comfort.",
    image: "https://placehold.co/600x400/e5e7eb/6b7280?text=Wireless+Headphones",
    features: [
      "Bluetooth 5.0 Connectivity",
      "Noise-Cancellation Technology",
      "20 Hours Battery Life",
      "Lightweight and Comfortable",
    ],
  };

  const containerStyle = { maxWidth: "1200px", margin: "0 auto", padding: "1rem" };

  return (
    <div style={{ backgroundColor: "#F9FAFB", color: "#1F2937", fontFamily: "sans-serif", minHeight: "100vh" }}>
      <main style={containerStyle}>
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem", paddingTop: "2rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "2rem" }}>
            <div style={{ flex: "1 1 400px" }}>
              <img src={product.image} alt={product.name} style={{ width: "100%", borderRadius: "0.75rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }} />
            </div>
            <div style={{ flex: "1 1 400px" }}>
              <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>{product.name}</h1>
              <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827", marginBottom: "1rem" }}>{product.price}</p>
              <p style={{ fontSize: "1rem", color: "#4B5563", marginBottom: "1.5rem" }}>{product.description}</p>
              <ul style={{ marginBottom: "1.5rem", paddingLeft: "1.5rem" }}>
                {product.features.map((feature, idx) => (
                  <li key={idx} style={{ listStyleType: "disc", marginBottom: "0.5rem" }}>{feature}</li>
                ))}
              </ul>
              <button style={{ backgroundColor: "#4F46E5", color: "white", padding: "0.75rem 2rem", borderRadius: "9999px", border: "none", fontWeight: "600", cursor: "pointer", fontSize: "1rem" }}>Add to Cart</button>
            </div>
          </div>

          {/* Related Products */}
          <section style={{ marginTop: "4rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1.5rem" }}>Related Products</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
              {[1, 2, 3, 4].map((num) => (
                <div key={num} style={{ backgroundColor: "white", borderRadius: "0.75rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden" }}>
                  <img src={`https://placehold.co/400x300/e5e7eb/6b7280?text=Product+${num}`} alt={`Product ${num}`} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                  <div style={{ padding: "1rem" }}>
                    <h3 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "0.5rem" }}>Product {num}</h3>
                    <p style={{ color: "#4B5563", marginBottom: "0.75rem" }}>Quick product description.</p>
                    <span style={{ fontWeight: "bold", fontSize: "1.125rem", color: "#111827" }}>$99</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;
