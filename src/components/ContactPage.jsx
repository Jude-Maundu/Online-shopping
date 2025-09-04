import React from "react";

const ContactPage = () => {
  const containerStyle = { maxWidth: "800px", margin: "0 auto", padding: "2rem" };

  return (
    <div style={{ backgroundColor: "#F9FAFB", color: "#1F2937", fontFamily: "sans-serif", minHeight: "100vh" }}>
      <main style={containerStyle}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", textAlign: "center", marginBottom: "2rem" }}>Contact Us</h1>

        <p style={{ textAlign: "center", fontSize: "1rem", color: "#4B5563", marginBottom: "2rem" }}>
          Have questions or need help? Fill out the form below and we'll get back to you as soon as possible.
        </p>

        <form style={{ backgroundColor: "white", padding: "2rem", borderRadius: "0.75rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="name" style={{ display: "block", fontWeight: "600", marginBottom: "0.5rem" }}>Name</label>
            <input type="text" id="name" name="name" placeholder="Your Name" style={{ width: "100%", padding: "0.75rem", border: "1px solid #D1D5DB", borderRadius: "0.5rem" }} />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="email" style={{ display: "block", fontWeight: "600", marginBottom: "0.5rem" }}>Email</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" style={{ width: "100%", padding: "0.75rem", border: "1px solid #D1D5DB", borderRadius: "0.5rem" }} />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label htmlFor="message" style={{ display: "block", fontWeight: "600", marginBottom: "0.5rem" }}>Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Write your message..." style={{ width: "100%", padding: "0.75rem", border: "1px solid #D1D5DB", borderRadius: "0.5rem" }}></textarea>
          </div>

          <button type="submit" style={{ backgroundColor: "#4F46E5", color: "white", padding: "0.75rem 2rem", borderRadius: "9999px", border: "none", fontWeight: "600", cursor: "pointer", fontSize: "1rem", display: "block", margin: "0 auto" }}>Send Message</button>
        </form>

        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <p>Or reach us at:</p>
          <p style={{ fontWeight: "600" }}>support@ecommercehub.com</p>
          <p>+1 (234) 567-8901</p>
        </div>
      </main>
    </div>
  );
};

export default ContactPage;
