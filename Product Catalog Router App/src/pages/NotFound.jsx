import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="stack">
      <h1>404</h1>
      <p className="muted">This page does not exist.</p>
      <Link className="btn-link" to="/">
        ← Back Home
      </Link>
    </section>
  );
}
