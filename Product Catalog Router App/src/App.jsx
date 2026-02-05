import { Routes, Route } from "react-router";
import PageShell from "./components/PageShell.jsx";

import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";

import ProductsLayout from "./pages/products/ProductsLayout.jsx";
import ProductsList from "./pages/products/ProductsList.jsx";
import ProductDetails from "./pages/products/ProductDetails.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<PageShell />}>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<ProductsLayout />}>
          <Route index element={<ProductsList />} />
          <Route path=":id" element={<ProductDetails />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
