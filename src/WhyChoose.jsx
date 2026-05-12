import React from "react";
import "./whychoose.css";
import { FaGraduationCap, FaUserTie, FaChartLine, FaClock } from "react-icons/fa";

const WhyChoose = () => {
  return (
    <section className="why-section">
      <h1 className="why-title">WHY CHOOSE THE INSPIRE CLASSES</h1>

      {/* underline */}
      <div className="why-underline"></div>

      <div className="why-container">

        {/* LEFT COLUMN */}
        <div className="why-column">
          <div className="why-point">
            <FaUserTie className="why-icon" />
            <div>
              <h3>Expert Faculty</h3>
              <p>Learn from highly qualified teachers with years of experience in board exams & competitions.</p>
            </div>
          </div>

          <div className="why-point">
            <FaChartLine className="why-icon" />
            <div>
              <h3>Proven Results</h3>
              <p>Consistently delivering top scores in 10th & 12th Boards with 95% student satisfaction.</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="why-column">
          <div className="why-point">
            <FaGraduationCap className="why-icon" />
            <div>
              <h3>Interactive Learning</h3>
              <p>Smart classrooms and modern teaching methods to make complex concepts easy to understand.</p>
            </div>
          </div>

          <div className="why-point">
            <FaClock className="why-icon" />
            <div>
              <h3>24/7 Doubt Support</h3>
              <p>Dedicated doubt-clearing sessions and online support to ensure no student is left behind.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;