import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p className="empty">No products match.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} {...p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}