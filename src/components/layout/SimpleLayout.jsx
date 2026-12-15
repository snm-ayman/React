import {Outlet} from "react-router";
import Header from "@components/layout/Header.jsx";
function SimpleLayout() {
    return (
            <>
                <Header />
                <main className="main--content" id="main">
                    <Outlet />
                </main>
            </>
    )
}
export default SimpleLayout