import { Link } from "react-router-dom";

const featuredMenu = [
  {
    name: "Signature Braai Platter",
    price: "R220",
    description: "A hearty platter with grilled meats, sides and rich flavour.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Palace Smash Burger",
    price: "R115",
    description: "Juicy burger stacked with cheese, sauce and crispy fries.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cocktail Pitcher",
    price: "R140",
    description: "Fresh, chilled and perfect for group nights out.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
  },
];

const eventPreview = [
  {
    title: "Friday Night Party",
    meta: "Every Friday • 7PM till late",
    description:
      "Start your weekend with loud energy, drinks specials and a packed crowd.",
  },
  {
    title: "Live DJ Saturdays",
    meta: "Every Saturday • 8PM till late",
    description:
      "Premium nightlife, hot music and a full entertainment vibe.",
  },
  {
    title: "Ladies Night",
    meta: "Every Thursday • 6PM till late",
    description:
      "Great atmosphere, smooth music and a perfect night out with friends.",
  },
];

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-overlay">
          <div className="container hero-content">
            <p className="eyebrow">Premium venue experience in Limpopo</p>
            <h1>Food, Drinks, Events and Luxury Stays in Limpopo</h1>
            <p className="hero-text">
              Enjoy premium dining, nightlife, entertainment and bookings all in
              one place. Built for mobile users who want fast access to menus,
              events and reservations.
            </p>

            <div className="hero-actions">
              <a
                href="https://wa.me/27663387744"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Book on WhatsApp
              </a>
              <Link to="/menu" className="btn btn-secondary">
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Why this works</p>
            <h2>Made to turn visitors into customers</h2>
          </div>

          <div className="card-grid three-cols">
            <div className="info-card">
              <h3>Restaurant</h3>
              <p>
                Show meals clearly so customers stop guessing and start ordering.
              </p>
            </div>

            <div className="info-card">
              <h3>Bar & Lounge</h3>
              <p>
                Promote drinks, specials and nightlife visuals that attract more
                walk-ins and bookings.
              </p>
            </div>

            <div className="info-card">
              <h3>Events</h3>
              <p>
                Push parties, DJs and weekend promotions with a clean booking
                path through WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Featured menu</p>
            <h2>Food and drinks worth showing off</h2>
            <p className="body-copy narrow">
              Customers are more likely to order when the menu looks clean,
              modern and easy to understand.
            </p>
          </div>

          <div className="card-grid">
            {featuredMenu.map((item, index) => (
              <div className="menu-card" key={index}>
                <img src={item.image} alt={item.name} className="menu-image" />
                <div className="menu-card-content">
                  <div className="menu-top-row">
                    <h3>{item.name}</h3>
                    <span className="price">{item.price}</span>
                  </div>
                  <p>{item.description}</p>
                  <a
                    href="https://wa.me/27663387744"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary small-btn"
                  >
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="centered-action">
            <Link to="/menu" className="btn btn-secondary">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Upcoming events</p>
            <h2>Keep the venue active and visible</h2>
            <p className="body-copy narrow">
              Events create repeat traffic. A strong website makes them easier
              to discover and easier to book.
            </p>
          </div>

          <div className="card-grid three-cols">
            {eventPreview.map((event, index) => (
              <div className="info-card event-card" key={index}>
                <span className="event-badge">{event.meta}</span>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <a
                  href="https://wa.me/27663387744"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary small-btn"
                >
                  Reserve on WhatsApp
                </a>
              </div>
            ))}
          </div>

          <div className="centered-action">
            <Link to="/events" className="btn btn-secondary">
              Explore Events
            </Link>
          </div>
        </div>
      </section>

      <section className="section alt-section">
        <div className="container two-col">
          <div className="accommodation-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury guest room"
              className="accommodation-image"
            />
          </div>

          <div>
            <p className="eyebrow">Accommodation</p>
            <h2>Stay the night in comfort</h2>
            <p className="body-copy">
              Velvet Palace is more than food and nightlife. Guests can also
              enjoy clean, stylish rooms for a full experience in one place.
            </p>

            <div className="highlight-box compact-box">
              <h3>Deluxe Room</h3>
              <p>Spacious room with modern comfort and premium finish.</p>
              <p className="price-tag">From R850 / night</p>
            </div>

            <a
              href="https://wa.me/27663387744"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Book a Stay
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="eyebrow">More than a pretty website</p>
            <h2>Built to help the business get more bookings</h2>
            <p className="body-copy">
              This demo is designed for hospitality businesses that want more
              calls, more WhatsApp bookings and a stronger online presence.
            </p>
            <a
              href="https://wa.me/27663387744"
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Get Your Website
            </a>
          </div>

          <div className="highlight-box">
            <h3>Quick Offer</h3>
            <p>Professional venue website</p>
            <p>Mobile friendly design</p>
            <p>WhatsApp booking integration</p>
            <p>Fast delivery</p>
            <p className="price-tag">Starting from R1000</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;