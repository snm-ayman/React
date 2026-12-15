import {Outlet} from "react-router";
import Header from "@components/layout/Header.jsx";
import Footer from "@components/layout/Footer.jsx";
function MainLayout() {
    return (
            <>
                <Header />
                <main className="main--content" id="main">
                    <Outlet />
                </main>
                <Footer />
            </>
    )
}
export default MainLayout