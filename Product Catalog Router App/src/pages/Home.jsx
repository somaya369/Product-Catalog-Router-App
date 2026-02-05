import { Link } from "react-router";
import Button from "../components/Button.jsx";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">React Router v7 Project</span>

        <h1 className="hero-title">
          Explore Modern Products <br /> With Smart Navigation
        </h1>

        <p className="hero-text">
          A clean multi-page React application using nested routes, dynamic pages,
          reusable components, and local product data — built like a real-world project.
        </p>

        <div className="hero-actions">
          <Link to="/products">
            <Button>Browse Products</Button>
          </Link>

          <Link to="/products" className="hero-link">
            View Catalog →
          </Link>
        </div>
      </div>
    </section>
  );
}
