const events = [
  {
    title: "Friday Night Party",
    date: "Every Friday",
    time: "7PM till late",
    description:
      "Kick off the weekend with big energy, good food and packed vibes.",
  },
  {
    title: "Live DJ Saturdays",
    date: "Every Saturday",
    time: "8PM till late",
    description:
      "Top DJs, premium drinks and a proper Saturday night atmosphere.",
  },
  {
    title: "Ladies Night",
    date: "Every Thursday",
    time: "6PM till late",
    description:
      "Special offers, smooth vibes and a great crowd all evening.",
  },
];

function Events() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Weekly entertainment</p>
          <h1>Upcoming Events</h1>
          <p className="body-copy narrow">
            Events are one of the fastest ways to drive traffic into venues like
            this. Make them visible and easy to book.
          </p>
        </div>

        <div className="card-grid three-cols">
          {events.map((event, index) => (
            <div className="info-card event-card" key={index}>
              <span className="event-badge">
                {event.date} • {event.time}
              </span>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <a
                href="https://wa.me/27663387744"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary small-btn"
              >
                Reserve via WhatsApp
              </a>
            </div>
          ))}
        </div>

        <div className="cta-panel">
          <h2>Need more event bookings?</h2>
          <p>
            A strong website makes your events easier to discover, easier to
            trust and easier to book.
          </p>
          <a
            href="https://wa.me/27663387744"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Get a Website Like This
          </a>
        </div>
      </div>
    </section>
  );
}

export default Events;