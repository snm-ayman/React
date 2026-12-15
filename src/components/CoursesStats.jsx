function Stats({courses}) {
    const totalCourses = courses.length;
    const freeCourses = courses.filter((course) => (course.price ??  0) === 0).length;
    const highlightCourses = courses.filter((course) => course.highlight ).length;
    return (
        <section className="courses--stats">
            <div>Total Courses: {totalCourses}</div>
            <div>Free Courses: {freeCourses}</div>
            <div>Highlighted Courses: {highlightCourses}</div>
        </section>

    )
}
export default Stats;