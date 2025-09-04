import React from "react";

const Homepage = () => {
  const categories = [
    { title: "Electronics", img: "Electronics", desc: "Gadgets for every passion." },
    { title: "Apparel", img: "Apparel", desc: "Style meets comfort." },
    { title: "Home Goods", img: "Home+Goods", desc: "Elevate your living space." },
  ];

  const products = [
    { name: "Stylish Watch", price: "$120", desc: "A timeless accessory for any occasion." },
    { name: "Wireless Headphones", price: "$199", desc: "Immersive sound, total freedom." },
    { name: "Leather Backpack", price: "$85", desc: "Durable and chic for your daily commute." },
    { name: "Scented Candle Set", price: "$45", desc: "Create a cozy ambiance in your home." },
  ];

  const containerStyle = { maxWidth: "1200px", margin: "0 auto", padding: "1rem" };
  const headerStyle = { backgroundColor: "white", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", position: "sticky", top: 0, zIndex: 50 };
  const footerStyle = { backgroundColor: "#111827", color: "#D1D5DB", padding: "2rem 0" };

  return (
    <div style={{ backgroundColor: "#F3F4F6", color: "#1F2937", fontFamily: "sans-serif" }}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ ...containerStyle, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="#" style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#111827", textDecoration: "none" }}>Duka Letu</a>
          <nav style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" style={{ color: "#4B5563", textDecoration: "none" }}>Shop All</a>
            <a href="#" style={{ color: "#4B5563", textDecoration: "none" }}>New Arrivals</a>
            <a href="#" style={{ color: "#4B5563", textDecoration: "none" }}>Sale</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main style={containerStyle}>
        {/* Hero Section */}
        <section style={{ marginBottom: "3rem", borderRadius: "1rem", overflow: "hidden", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", position: "relative", backgroundImage: "url('https://placehold.co/1200x600/1e293b/d1d5db?text=Shop+Our+New+Collection')", backgroundSize: "cover", backgroundPosition: "center" }}>
          <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)" }}></div>
          <div style={{ position: "relative", zIndex: 10, padding: "4rem", textAlign: "center", color: "white" }}>
            <h1 style={{ fontSize: "2.5rem", fontWeight: "800", marginBottom: "1rem" }}>Discover Your Style</h1>
            <p style={{ fontSize: "1.25rem", marginBottom: "2rem", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>Explore our curated collection of high-quality products for every need.</p>
            <a href="#" style={{ backgroundColor: "white", color: "#111827", fontWeight: "600", padding: "0.75rem 2rem", borderRadius: "9999px", textDecoration: "none" }}>Shop Now</a>
          </div>
        </section>

        {/* Product Categories Section */}
        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.875rem", fontWeight: "bold", textAlign: "center", marginBottom: "2rem" }}>Shop by Category</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
            {categories.map((cat) => (
              <div key={cat.title} style={{ backgroundColor: "white", borderRadius: "0.75rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden", textAlign: "center" }}>
                <img src={`https://placehold.co/600x400/374151/d1d5db?text=${cat.img}`} alt={cat.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                <div style={{ padding: "1.5rem" }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem" }}>{cat.title}</h3>
                  <p style={{ color: "#4B5563" }}>{cat.desc}</p>
                  <a href="#" style={{ display: "inline-block", marginTop: "1rem", color: "#4F46E5", textDecoration: "underline" }}>View All</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Products Section */}
        <section style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.875rem", fontWeight: "bold", textAlign: "center", marginBottom: "2rem" }}>Featured Products</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
            {products.map((product, idx) => (
              <div key={idx} style={{ backgroundColor: "white", borderRadius: "0.75rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", overflow: "hidden" }}>
                <img src={`https://placehold.co/400x300/e5e7eb/6b7280?text=Product+${idx + 1}`} alt={product.name} style={{ width: "100%", height: "220px", objectFit: "cover" }} />
                <div style={{ padding: "1rem" }}>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: "600", color: "#111827" }}>{product.name}</h3>
                  <p style={{ color: "#4B5563", marginTop: "0.25rem", marginBottom: "0.5rem" }}>{product.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "1.25rem", fontWeight: "bold", color: "#111827" }}>{product.price}</span>
                    <button style={{ backgroundColor: "#4F46E5", color: "white", padding: "0.5rem 1rem", borderRadius: "9999px", border: "none", fontWeight: "600", cursor: "pointer" }}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={footerStyle}>
        <div style={{ ...containerStyle, textAlign: "center", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <p>&copy; 2024 E-Commerce Hub. All rights reserved.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
            <a href="#" style={{ color: "#D1D5DB", textDecoration: "none" }}>About Us</a>
            <a href="#" style={{ color: "#D1D5DB", textDecoration: "none" }}>Contact</a>
            <a href="#" style={{ color: "#D1D5DB", textDecoration: "none" }}>Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
