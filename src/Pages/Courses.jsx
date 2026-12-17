import { useState } from "react";
import CourseCard from "../components/Courses/Card";
import courses from "../data/courses"
import Stats from "../components/Courses/Stats.jsx";
import Counter from "../components/Counter";
import CoursesFilter from "../components/Courses/Filter.jsx";

function Courses() {
  const [search, setSearch] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [specialOnly, setSpecialOnly] = useState(false);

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
