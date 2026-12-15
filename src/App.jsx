//import Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
// Import Pages
import {Routes, Route} from "react-router";
import LandingPage from "./Pages/Landingpage";
import Courses from "./Pages/Courses";
import Register from "./Pages/Register";
import Contact from "./Pages/Contact";
import About from "./Pages/About";

function App() {
    return (
        <>
            <Header />
            <main className="main--content" id="main">
                <Routes>
                    <Route path="/" element={<h1>Home</h1>} />
                    <Route path="/landingpage" element={<LandingPage />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<h1>404 - Seite nicht gefunden</h1>} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}

export default App;
