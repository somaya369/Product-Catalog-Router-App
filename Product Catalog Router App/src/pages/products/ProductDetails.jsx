import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { products } from "../../data/products.js";
import Button from "../../components/Button.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = useMemo(() => products.find((p) => p.id === id), [id]);

  if (!product) {
    return (
      <div className="stack">
        <h2>Product not found</h2>
        <p className="muted">
          The product you’re looking for doesn’t exist or may have been removed.
        </p>
        <Link className="btn-link" to="/products">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <article className="details">
      <div className="details-top">
        <div className="pill">{product.category}</div>
        <h2>{product.name}</h2>
        <div className="price big">${product.price.toFixed(2)}</div>
      </div>

      <p className="muted">{product.description}</p>

      <div className="row">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Back to Products
        </Button>
        <Link to="/products" className="btn-link">
          Go to List →
        </Link>
      </div>
    </article>
  );
}
