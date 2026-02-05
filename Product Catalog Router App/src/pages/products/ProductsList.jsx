import { useOutletContext } from "react-router";
import { products } from "../../data/products";
import ProductGrid from "../../components/ProductGrid";

export default function ProductsList() {
  const { category } = useOutletContext();

  const filtered =
    category === "all"
      ? products
      : products.filter(p => p.category === category);

  return <ProductGrid products={filtered} />;
}
