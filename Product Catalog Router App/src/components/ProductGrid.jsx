import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products }) {
  return (
    <section className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
