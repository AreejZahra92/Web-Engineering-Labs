import Button from "./Button";

export default function ProductCard({ title, price, image, category, inStock, onAddToCart }) {
  return (
    <article className="product-card">
      <img src={image} alt={title} />
      <div className="product-card__body">
        <p className="product-card__category">{category}</p>
        <h3>{title}</h3>
        <p className="product-card__price">Rs {price.toLocaleString()}</p>

        {price > 10000 && <span className="badge">Free delivery</span>}

        <p className={inStock ? "stock stock--in" : "stock stock--out"}>
          {inStock ? "In stock" : "Sold out"}
        </p>

        <Button
          label="Add to cart"
          size="sm"
          icon="🛒"
          disabled={!inStock}
          onClick={() => onAddToCart(title)}
        />
      </div>
    </article>
  );
}