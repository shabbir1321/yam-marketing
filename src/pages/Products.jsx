import { useState } from "react";
import "./Products.css";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";

const products = [
  {
    name: "Naseem",
    desc: "Premium Arabic fragrance",
    image: "/products/naseem.png",
    whatsappText: "Naseem perfumes",
    category: "attar",
  },
  {
    name: "Hamidi",
    desc: "Elegant long-lasting perfumes",
    image: "/products/hamidi.png",
    whatsappText: "Hamidi perfumes",
    category: "perfume",
  },
  {
    name: "Bella Vita",
    desc: "Modern luxury scents",
    image: "/products/bellavita.png",
    whatsappText: "Bella Vita perfumes",
    category: "perfume",
  },
  {
    name: "Wild Stone",
    desc: "Bold everyday fragrances",
    image: "/products/wildstone.png",
    whatsappText: "Wild Stone perfumes",
    category: "perfume",
  },
];

export default function Products() {
  const [filter, setFilter] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <>
      <Navbar />

      <section className="products">
        <h1>Our Products</h1>
        <p className="products-sub">
          Explore premium perfumes & authentic attars from top brands.
        </p>

        {/* FILTER BUTTONS */}
        <div className="filter-buttons">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "perfume" ? "active" : ""}
            onClick={() => setFilter("perfume")}
          >
            Perfumes
          </button>

          <button
            className={filter === "attar" ? "active" : ""}
            onClick={() => setFilter("attar")}
          >
            Attars
          </button>
        </div>

        {/* PRODUCTS GRID */}
        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      </section>

      {/* PRODUCT MODAL */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
