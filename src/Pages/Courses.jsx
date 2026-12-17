import { useEffect, useState } from "react";
import CourseCard from "../components/Courses/Card";
import Stats from "../components/Courses/Stats.jsx";
import Counter from "../components/Counter";
import CoursesFilter from "../components/Courses/Filter.jsx";
const API_URL = "https://dummyjson.com/products?limit=12";

function Courses() {
    // Daten von der API
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [specialOnly, setSpecialOnly] = useState(false);
    useEffect(() => {
        fetch(API_URL)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                const mapped = data.products.map((product) => ({
                    id: product.id,
                    title: product.title,
                    lessons: product.stock,
                    price: product.id % 4 === 0 ? 0 : product.price,
                    isSpecial: product.rating >= 4,
                    challenges: product.rating >= 3 ? "Yes" : "No",
                    description: '',
                    image: product.thumbnail,
                }));
                setCourses(mapped);

            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);
    const allFilteredCourses = courses.filter((course) => {
        if (!course.title.toLowerCase().includes(search.toLowerCase())) {
            return false;
        }
        if (typeFilter === "free" && course.price !== 0) {
            return false;
        }
        if (typeFilter === "paid" && course.price === 0) {
            return false;
        }
        if (specialOnly && !course.isSpecial) {
            return false;
        }
        return true;
    });

    if (loading) return <p>Kurse werden geladen…</p>;
    if (error) return <p>Fehler beim Laden: {error}</p>;

    return (
        <>
            <h1>Courses</h1>
            <Stats courses={allFilteredCourses} />
            <CoursesFilter
                search={search}
                setSearch={setSearch}
                typeFilter={typeFilter}
                setTypeFilter={setTypeFilter}
                specialOnly={specialOnly}
                setSpecialOnly={setSpecialOnly}
            />
            <section className="courses" id="courses" aria-label="Kursliste">
                {allFilteredCourses.map((course) => {
                    return <CourseCard key={course.id} {...course} />;
                })}
            </section>
            <Counter />
        </>
    );
}

export default Courses;
