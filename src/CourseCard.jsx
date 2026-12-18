
function CourseCard({ course, enrolled, onEnroll }) {
return (
    <div className="card">
    <h3>{course.title}</h3>

    <p>
        {course.weeks} weeks · ₹{course.price}
    </p>

    <button
        disabled={enrolled}
        onClick={() => onEnroll(course)}
    >
        {enrolled ? "Enrolled ✓" : "Enroll"}
    </button>
    </div>
);
}

export default CourseCard;
