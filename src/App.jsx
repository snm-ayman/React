//import Layout
import Mainlayout from "@components/layout/MainLayout.jsx";
import Simplelayout from "@components/layout/SimpleLayout.jsx";
// Import Pages
import {Routes, Route} from "react-router";
import Home from "./Pages/home.jsx";
import LandingPage from "./Pages/Landingpage";
import Courses from "./Pages/Courses";
import Register from "./Pages/Register";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import PageNotFound from "./Pages/404";
import CourseDetails from "./Pages/CourseDetails.jsx";
import {Team} from "./Pages/Team";

function App() {
    return (
        <>
            <Routes>
                <Route element={<Mainlayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/landingpage" element={<LandingPage />} />
                    <Route path="/courses" element={<Courses />} />
                    <Route path="/courses/:id" element={<CourseDetails />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/team" element={<Team />} />
                </Route>
                <Route element={<Simplelayout />}>
                    <Route path="/register" element={<Register />} />
                    <Route path="*" element={<PageNotFound />} />
                </Route>
            </Routes>
        </>
    );
}

export default App;
