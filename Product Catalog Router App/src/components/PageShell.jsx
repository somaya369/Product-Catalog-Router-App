import { Outlet } from "react-router";
import Navbar from "./Navbar.jsx";

export default function PageShell() {
  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
