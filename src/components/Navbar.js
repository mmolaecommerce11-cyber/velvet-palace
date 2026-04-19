import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Velvet Palace
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/events">Events</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <a
          href="https://wa.me/27663387744"
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary nav-cta"
        >
          Book on WhatsApp
        </a>
      </div>
    </header>
  );
}

export default Navbar;