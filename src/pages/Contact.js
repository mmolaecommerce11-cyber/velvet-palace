function Contact() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Get in touch</p>
          <h1>Contact & Bookings</h1>
          <p className="body-copy narrow">
            Bookings and reservations are confirmed through WhatsApp for speed
            and convenience.
          </p>
        </div>

        <div className="two-col">
          <div className="contact-card">
            <h3>Venue Details</h3>
            <p>
              <strong>Phone:</strong> 066 338 7744
            </p>
            <p>
              <strong>Email:</strong> wisemanmmola33@gmail.com
            </p>
            <p>
              <strong>Location:</strong> Limpopo, South Africa
            </p>
            <p>
              <strong>Hours:</strong> Mon - Sun | 10:00 - Late
            </p>

            <a
              href="https://wa.me/27663387744"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Book on WhatsApp
            </a>
          </div>

          <div className="contact-card">
            <h3>Find Us</h3>
            <div className="map-placeholder">
              <span>Limpopo, South Africa</span>
            </div>
            <p className="map-note">
              Easy to find, easy to contact, easy to book.
            </p>
          </div>
        </div>

        <div className="two-col contact-lower">
          <div className="contact-card">
            <h3>Follow the Vibe</h3>
            <ul className="clean-list">
              <li>Instagram: @velvetpalace</li>
              <li>Facebook: Velvet Palace</li>
              <li>TikTok: @velvetpalace</li>
            </ul>
          </div>

          <div className="contact-card">
            <h3>Website Offer</h3>
            <p>
              This is a demo website built to help venues get more customers.
            </p>
            <p>Includes:</p>
            <ul className="clean-list">
              <li>Modern design</li>
              <li>Mobile responsiveness</li>
              <li>WhatsApp integration</li>
              <li>Fast delivery</li>
            </ul>
            <p className="price-tag">Starting from R1000</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;