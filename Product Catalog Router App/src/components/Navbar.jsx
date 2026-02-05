import { NavLink } from "react-router";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " nav-link--active" : "");

  return (
    <header className="nav">
      <div className="nav-inner container">
        <div className="brand">Product Catalog</div>

        <nav className="nav-links">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
