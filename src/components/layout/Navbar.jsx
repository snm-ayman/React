import { NavLink } from "react-router";
function Navbar() {
    return (
      <nav className="site-nav" aria-label="Hauptnavigation">
        <NavLink to="/landingpage">Landingpage</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/register">Register</NavLink>
      </nav>
    );
}
export default Navbar;