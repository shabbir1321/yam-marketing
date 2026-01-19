import Navbar from "../components/Navbar";
import "./Contact.css";

export default function Contact() {
  return (
    <>
      <Navbar />

      <section className="contact">
        <h1>Contact Us</h1>

        <p className="contact-sub">
          Visit or contact YAM Marketing for premium perfumes & authentic attars.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>YAM Marketing</h3>
            <p>📍 Burhanpur, Madhya Pradesh</p>
            <p>📞 +91 90000 00000</p>
            <p>🕒 Open: 10 AM – 9 PM</p>

            <a
              href="https://wa.me/919000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="contact-map">
  <iframe
    title="YAM Marketing Location"
    src="https://www.google.com/maps?q=YAM+Marketing+Burhanpur&output=embed"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

        </div>
      </section>
    </>
  );
}
