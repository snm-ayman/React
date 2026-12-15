import Navbar from "./Navbar";
//import logo from "../../assets/logo.jpg";
function Header() {
    return (
        <header className="site-header">
            <div>
                <a className="site-logo" href="/">
                    WBS - React
                </a>
            </div>

            <Navbar />
        </header>
    );
}
export default Header;
