const menuItems = [
  {
    name: "Grilled T-Bone",
    price: "R180",
    description: "Juicy grilled steak served with chips and salad.",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cheese Burger Deluxe",
    price: "R95",
    description: "Loaded burger with fries and house sauce.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Chicken Wings",
    price: "R85",
    description: "Sticky wings with a spicy lounge-style glaze.",
    image:
      "https://images.unsplash.com/photo-1608039755401-742074f0548d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Cocktail Pitcher",
    price: "R140",
    description: "Fresh fruit cocktail pitcher perfect for groups.",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Premium Whiskey",
    price: "R55",
    description: "Smooth premium pour for late-night chill sessions.",
    image:
      "https://images.unsplash.com/photo-1514361892635-eae31ec28b05?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Shisa Nyama Platter",
    price: "R220",
    description: "A full platter for sharing with serious appetite.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
  },
];

function Menu() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Food & drinks</p>
          <h1>Menu Highlights</h1>
          <p className="body-copy narrow">
            A clean menu makes it easier for customers to choose quickly and
            place orders without friction.
          </p>
        </div>

        <div className="card-grid">
          {menuItems.map((item, index) => (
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

        <div className="cta-panel">
          <h2>Want a menu page like this for your venue?</h2>
          <p>
            I build modern websites that help restaurants and lounges get more
            orders and bookings.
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
      </div>
    </section>
  );
}

export default Menu;