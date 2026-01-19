import Navbar from "../components/Navbar";
import "./About.css";

export default function About() {
  return (
    <>
      <Navbar />

      <section className="about">
        <h1>About YAM Marketing</h1>

        <p className="about-intro">
          YAM Marketing is a trusted perfume and attar store based in
          <strong> Burhanpur</strong>, offering a curated selection of premium
          fragrances from well-known brands.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <h3>Our Vision</h3>
            <p>
              To help every customer discover a fragrance that reflects their
              personality, style, and emotions.
            </p>
          </div>

          <div className="about-card">
            <h3>What We Offer</h3>
            <p>
              A wide range of perfumes and authentic attars from brands like
              Naseem, Hamidi, Bella Vita, and Wild Stone.
            </p>
          </div>

          <div className="about-card">
            <h3>Why Choose Us</h3>
            <p>
              Genuine products, expert guidance, and a passion for fine
              fragrances that last.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
