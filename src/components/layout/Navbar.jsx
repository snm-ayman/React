import { Link } from "react-router";
function Navbar() {
    return (
      <nav className="site-nav" aria-label="Hauptnavigation">
        <Link to="/landingpage">Landingpage</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/about">About us</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/register">Register</Link>
      </nav>
    );
}
export default Navbar;