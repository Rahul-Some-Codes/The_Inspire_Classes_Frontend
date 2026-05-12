import React from "react";
import "./Faculty.css";

const Faculty = () => {
  const facultyMembers = [
    {
      name: "Rahul Kumar",
      subject: "Java Full Stack Developer",
      desc: "Expert in building scalable and modern web applications with deep industry knowledge.",
      img: "/faculty/rahul.jpeg",
      link: "https://rahulportfoliotech.netlify.app", 
    },
    {
      name: "Ramjanm Kumar",
      subject: "Science Specialist (M.Sc, B.Ed)",
      desc: "Having 6 years of teaching experience. Passionate about simplifying complex Science concepts for students.",
      img: "/faculty/ramjanm.jpeg",
      link: "#", 
    },
    {
      name: "Pankaj Kumar",
      subject: "Mathematics Expert (M.Sc, B.Ed)",
      desc: "Having 8 years of teaching experience. Specialized in Vedic Maths and Board level Mathematics.",
      img: "/faculty/pankaj.jpeg",
      link: "#",
    },
    {
      name: "Ravi Kumar",
      subject: "Arts & Commerce Mentor (M.A, B.Ed)",
      desc: "Having 12 years of teaching experience. Expert in Economics, History, and Business Studies.",
      img: "/faculty/ravi.jpeg",
      link: "#",
    },
  ];

  return (
    <section className="faculty-section" id="faculty">
      <h1 className="faculty-title">Our Expert Faculty</h1>
      <p className="faculty-subtitle">Learn from the best educators dedicated to your success</p>

      <div className="faculty-wrapper">
        {facultyMembers.map((member, index) => (
          <div className="faculty-card" key={index}>
            <div className="faculty-img-wrapper">
              <img src={member.img} alt={member.name} className="faculty-img" />
            </div>

            <div className="faculty-content">
              <h3>{member.name}</h3>
              {/* Qualification aur Subject yahan dikhega */}
              <h4>{member.subject}</h4>
              <p>{member.desc}</p>

              {/* Sirf Rahul Kumar ke liye button dikhega */}
              {member.link && member.link !== "#" && (
                <a href={member.link} target="_blank" rel="noopener noreferrer" className="faculty-btn">
                  Know more→
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faculty;