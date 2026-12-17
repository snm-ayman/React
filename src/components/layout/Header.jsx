import Navbar from "./Navbar";
import logo from "../../assets/logo.png";
function Header() {
    return (
        <header className="site-header">
            <div>
                <a className="site-logo" href="/">
                    <img className="site-logo" src={logo} alt="Site Logo" />
                </a>
            </div>

            <Navbar />
        </header>
    );
}
export default Header;
