function Stats({courses}) {
    const totalCourses = courses.length;
    const freeCourses = courses.filter((course) => (course.price ??  0) === 0).length;
    const highlightCourses = courses.filter((course) => course.highlight ).length;
    return (
        <section className="courses--stats">
            <p>Total Courses: <span>{totalCourses}</span></p>
            <p>Free Courses: <span>{freeCourses}</span></p>
            <p>Highlighted Courses: <span>{highlightCourses}</span></p>
        </section>

    )
}
export default Stats;