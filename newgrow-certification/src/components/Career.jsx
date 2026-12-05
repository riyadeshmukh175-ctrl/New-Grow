
import React from "react";
import "./Career.css";
import { FaBriefcase, FaUserTie, FaGraduationCap } from "react-icons/fa";

function Career() {
  return (
    <div className="career-page">

      <section className="career-banner">
        <h1>Career Opportunities</h1>
        <p>Home / Career</p>
      </section>

      <section className="career-content container">

        <div className="career-heading">
          <span>JOIN OUR TEAM</span>
          <h2>Build Your Career with NewGrow Certification</h2>
          <p>
            We believe in talented people, teamwork and continuous learning.
            Explore opportunities to grow with us.
          </p>
        </div>

        <div className="career-benefits">

          <div className="career-card">
            <FaBriefcase />
            <h3>Career Growth</h3>
            <p>Learn new skills and grow professionally with our team.</p>
          </div>

          <div className="career-card">
            <FaUserTie />
            <h3>Professional Team</h3>
            <p>Work with dedicated professionals in a supportive environment.</p>
          </div>

          <div className="career-card">
            <FaGraduationCap />
            <h3>Learning Opportunities</h3>
            <p>Improve your knowledge and develop your professional skills.</p>
          </div>

        </div>

        <div className="career-message">
          <h2>Want to Work With Us?</h2>
          <p>
            Interested in joining NewGrow Certification?
            Contact us to discuss career opportunities.
          </p>
          <a href="/contact">Contact Us →</a>
        </div>

      </section>
    </div>
  );
}

export default Career;
