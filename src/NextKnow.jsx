import React, { useState, useEffect } from "react";
import "./NextKnow.css";

function NextKnow() {
  const text = "Next-gen learning for modern innovators";

  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Typing characters
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 100);

      return () => clearTimeout(timeout);
    }

    // When completed → wait → restart
    if (index === text.length) {
      const resetTimeout = setTimeout(() => {
        setDisplayText("");
        setIndex(0);
      }, 3000); // 15 seconds wait

      return () => clearTimeout(resetTimeout);
    }
  }, [index, text]);

  return (
    <section className="nextknow-section">
      <div className="nextknow-container">

        <div className="nk-left">
          <h1 className="nk-title">{displayText}</h1>

          <p className="nk-desc">
            Stay ahead with powerful tools, insightful knowledge, and a community
            built for learners and creators.
          </p>

          <div className="nk-trust-row">
            <div className="trust-item"><span className="trust-icon">⭐</span> 1K+ Users</div>
            <div className="trust-item"><span className="trust-icon">🔒</span> Secure Platform</div>
            <div className="trust-item"><span className="trust-icon">⚡</span> Fast & Reliable</div>
          </div>
        </div>

        <div className="nk-right">
          <img
            src="/icon/school_icon.png"
            alt="Illustration"
            className="nk-illustration"
          />
        </div>

      </div>
    </section>
  );
}

export default NextKnow;
