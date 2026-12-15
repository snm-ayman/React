import Navbar from "./Navbar";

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
