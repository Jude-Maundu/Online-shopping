import logo from './logo.svg';
import './App.css'; 
import ContactPage from './components/ContactPage';
import Homepage from './components/Homepage';
import ProductsPage from './components/ProductsPage';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#111827", // dark gray/navy
    color: "#F9FAFB",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "sticky",
    top: 0,
    zIndex: 50
  };

  const navStyle = {
    display: "flex",
    gap: "1.5rem"
  };

  const linkStyle = {
    color: "#F9FAFB",
    textDecoration: "none",
    fontWeight: 500,
    fontSize: "1rem",
    transition: "color 0.3s ease"
  };

  const linkHoverStyle = {
    color: "#6366F1" // indigo on hover
  };

  return (
    <div className="App">
      <Router>
        <header style={headerStyle}>
          <h1 style={{ margin: 0, fontSize: "1.5rem", fontWeight: "bold" }}>DukaLetu</h1>
          <nav style={navStyle}>
            <Link
              to="/"
              style={linkStyle}
              onMouseEnter={(e) => (e.target.style.color = linkHoverStyle.color)}
              onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
            >
              Home
            </Link>
            <Link
              to="/products"
              style={linkStyle}
              onMouseEnter={(e) => (e.target.style.color = linkHoverStyle.color)}
              onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
            >
              Products
            </Link>
            <Link
              to="/contact"
              style={linkStyle}
              onMouseEnter={(e) => (e.target.style.color = linkHoverStyle.color)}
              onMouseLeave={(e) => (e.target.style.color = linkStyle.color)}
            >
              Contact
            </Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
