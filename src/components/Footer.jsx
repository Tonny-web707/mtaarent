import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>MtaaRent</h2>

      <p>Find your next home, without unnecessary journeys.</p>

      <div>
        <Link to="/">Home</Link>
        <Link to="/properties">Find Houses</Link>
        <Link to="/add-property">List Your Property</Link>
      </div>

      <p>© 2026 MtaaRent. All rights reserved.</p>
    </footer>
  );
}

export default Footer;