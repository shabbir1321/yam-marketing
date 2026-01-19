import Navbar from "../components/Navbar";
import "./Home.css";
import bottleImg from "../assets/attar_1.png";

export default function Home() {
  return (
    <div className="home">
      <Navbar />

      

      <section className="hero">
        <div className="hero-left">
          <h1>
            Evoke Every <br />
            Emotion with <br />
            Fragrance
          </h1>

          <p className="hero-desc">
            YAM Marketing offers premium perfumes & authentic attars from top
            brands like Naseem, Hamidi, Bella Vita & Wild Stone.
          </p>

          <div className="hero-buttons">
           <a
    href="https://wa.me/917389072753"
    target="_blank"
    rel="noopener noreferrer"
    className="primary-btn"
  >
    Order on WhatsApp
  </a>
            <span className="secondary-link">Best of Fragrance →</span>
          </div>
        </div>

        <div className="hero-right">
          <p className="price">₹2030</p>
          <p className="product-name">Gold Memoir</p>
          <p className="small-desc">
            Elevate your everyday moments with luxurious fragrances crafted to
            leave a lasting impression.
          </p>
        </div>

        {/* REAL IMAGES */}
        <img src={bottleImg} className="bottle bottle-1" />
        <img src={bottleImg} className="bottle bottle-2" />
        <img src={bottleImg} className="bottle bottle-3" />
      </section>

      <section className="best-seller">
        <div className="best-title">
          <span>BEST</span>
          <span>SELLER</span>
        </div>

        <div className="product-card">
          <h4>₹1199</h4>
          <p>Enchanted Blooms</p>
        </div>

        <div className="product-card">
          <h4>₹1699</h4>
          <p>Mystic Oud</p>
        </div>

        <div className="product-card">
          <h4>₹2500</h4>
          <p>Ocean Breeze</p>
        </div>
      </section>
      {/* BRANDS SECTION */}
<section className="brands">
  <p className="brands-subtitle">AVAILABLE BRANDS</p>

  <div className="brands-list">
    <div className="brand-card">Naseem</div>
    <div className="brand-card">Hamidi</div>
    <div className="brand-card">Bella Vita</div>
    <div className="brand-card">Wild Stone</div>
  </div>
</section>
{/* FRAGRANCE GUIDE */}
<section className="fragrance-guide">
  <h2>Find Your Perfect Fragrance</h2>
  <p className="guide-sub">
    Not sure what to choose? Let us help you find a scent that matches your style.
  </p>

  <div className="guide-cards">
    <div className="guide-card">
      <h3>Fresh</h3>
      <p>Light, refreshing fragrances ideal for daily wear.</p>
    </div>

    <div className="guide-card">
      <h3>Woody / Oud</h3>
      <p>Rich, long-lasting scents for premium and special occasions.</p>
    </div>

    <div className="guide-card">
      <h3>Floral / Soft</h3>
      <p>Elegant and subtle fragrances with a smooth finish.</p>
    </div>
  </div>
</section>




{/* BEST SELLER SPOTLIGHT */}
<section className="best-spotlight">
  <div className="spotlight-content">
    <h2>Our Best Seller</h2>

    <h3>Oud Inspired Fragrances</h3>

    <p>
      Loved by our customers in Burhanpur, these fragrances are known for
      their rich aroma and long-lasting impression. A perfect choice for
      special occasions and everyday elegance.
    </p>

    <a
      href="https://wa.me/919000000000?text=I%20want%20to%20enquire%20about%20your%20best%20selling%20fragrances"
      target="_blank"
      rel="noopener noreferrer"
      className="spotlight-btn"
    >
      Enquire on WhatsApp
    </a>
  </div>
</section>

{/* VISUAL QUOTE SEPARATOR */}
<section className="quote-separator">
  <p>
    “Fragrance is not just a scent —
    <br />
    its a memory you carry.”
  </p>
</section>
{/* FOOTER */}
<footer className="footer">
  <div className="footer-content">
    <h3>YAM Marketing</h3>
    <p>Premium Perfumes & Authentic Attars</p>

    <p className="footer-location">
      📍 Burhanpur, Madhya Pradesh
    </p>

    <a
      href="https://wa.me/919000000000"
      target="_blank"
      rel="noopener noreferrer"
      className="footer-whatsapp"
    >
      Order on WhatsApp
    </a>
    
  </div>
</footer>


    </div>
  );
}
