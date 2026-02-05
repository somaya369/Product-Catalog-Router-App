import { Link } from "react-router";

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <div className="card-top">
        <div className="pill">{product.category}</div>
        <h3 className="card-title">{product.name}</h3>
        <div className="price">${product.price.toFixed(2)}</div>
      </div>

      <p className="card-desc">{product.description}</p>

      <div className="card-actions">
        <Link className="btn-link" to={`/products/${product.id}`}>
          View Details →
        </Link>
      </div>
    </article>
  );
}
