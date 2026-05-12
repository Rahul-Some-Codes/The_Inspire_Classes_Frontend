import React from "react";
import "./Courses.css";

const Courses = () => {
    const courseData = [
        {
            title: "Class 12th",
            img: "/Course/inter_12.webp",
            desc: "Comprehensive preparation for Board Exams with focus on Science, Commerce, and Arts streams.",
        },
        {
            title: "Class 11th",
            img: "/Course/inter_11.jpg",
            desc: "Building a strong foundation for higher education and competitive exams like JEE/NEET.",
        },
        {
            title: "Class 10th",
            img: "/Course/tenth.webp",
            desc: "Targeted learning to excel in Board Exams with in-depth concept clarity in all subjects.",
        },
        {
            title: "Class 9th",
            img: "/Course/ninth.png",
            desc: "Strengthening basics to ensure a smooth transition to senior secondary education levels.",
        },
    ];

    return (
        <section className="course-section" id="courses">
            {/* Heading */}
            <h1 className="course-title">Our Popular Courses</h1>
            <p className="course-subtitle">
                Expert-led classes designed to help students excel in their academic journey.
            </p>

            {/* COURSE CARDS */}
            <div className="course-card-wrapper">
                {courseData.map((course, index) => (
                    <div className="course-card" key={index}>
                        <img
                            src={course.img}
                            alt={course.title}
                            className="course-img"
                        />
                        <h3>{course.title}</h3>
                        <p>{course.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Courses;