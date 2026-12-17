import {NavLink} from "react-router";

function Navbar() {
    return (
        <nav className="site-nav main--nav" aria-label="Hauptnavigation" id="main-navigation">
            <div className="nav--container" role="navigation">
                <ul className="menu--mega-menu menu--items">
                    <li className="menu-item"> <NavLink to="/landingpage" className="menu--item-link">Landingpage</NavLink></li>
                    <li className="menu-item"> <NavLink to="/courses" className="menu--item-link">Courses</NavLink></li>
                    <li className="menu-item"> <NavLink to="/about" className="menu--item-link">About us</NavLink></li>
                    <li className="menu-item"> <NavLink to="/contact" className="menu--item-link">Contact</NavLink></li>
                    <li className="menu-item"> <NavLink to="/register" className="menu--item-link">Register</NavLink></li>
                    <li className="menu-item"> <NavLink to="/team" className="menu--item-link">Team</NavLink></li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;