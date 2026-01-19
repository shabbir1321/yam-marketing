import "./ProductModal.css";

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        {/* IMAGE */}
        <div className="modal-image-wrap">
          <img src={product.image} alt={product.name} />
        </div>

        {/* CONTENT */}
        <h2>{product.name}</h2>
        <p>{product.desc}</p>

        {/* CTA */}
        <a
          href={`https://wa.me/919000000000?text=I%20want%20to%20enquire%20about%20${encodeURIComponent(
            product.whatsappText
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="modal-cta"
        >
          Enquire via WhatsApp
        </a>
      </div>
    </div>
  );
}
