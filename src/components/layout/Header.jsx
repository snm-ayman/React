import Navbar from "./Navbar";
import {Link} from "react-router";
import logo from "../../assets/logo.png";
function Header() {
    return (
        <header className="site-header">
            <div>
                <Link className="site-logo" to="/">
                    <img className="site-logo" src={logo} alt="Site Logo" />
                </Link>
            </div>

            <Navbar />
        </header>
    );
}
export default Header;
