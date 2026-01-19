import "./ProductCard.css";

export default function ProductCard({ product, onClick }) {
  return (
    <div className="product-box" onClick={onClick}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.desc}</p>
    </div>
  );
}
