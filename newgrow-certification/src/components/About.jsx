import React from "react";
import "./About.css";
import { FaAward, FaEnvelopeOpenText, FaBriefcase } from "react-icons/fa";
import aboutImg from "../assets/businesscall.png";
import PageBanner from "./PageBanner";

function About() {
  return (
    <div className="about-page">

      {/* PAGE BANNER */}
      <PageBanner title="About Us" />

      {/* ABOUT CONTENT */}
      <section className="about-content container">
        <div className="about-heading">
          <h2>Welcome to NewGrow Certification</h2>
          <div className="about-line"></div>
        </div>

        <div className="row align-items-center">
          <div className="col-lg-7">
            <p>
              Welcome to NewGrow Certification. We are a company driven by
              innovation, integrity, and a commitment to delivering high-quality
              solutions in reliable ISO certification services. Our passion for
              excellence guides us in creating value for our clients through
              personalized and impactful services.
            </p>

            <p>
              Our team is made up of skilled professionals dedicated to advancing
              ISO certifications, licences and supporting clients in achieving
              their goals. We pride ourselves on understanding each client's
              unique needs and delivering results that make a positive difference.
            </p>

            <p>
              Since our founding, we have built trusted partnerships across
              different industries, always striving to meet and exceed
              expectations. We believe that by working collaboratively with our
              clients and embracing a future-focused mindset, we can contribute
              meaningfully to a more sustainable and prosperous future.
            </p>
          </div>

          <div className="col-lg-5 text-center">
            <img src={aboutImg} alt="About us" className="about-img" />
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="awards-section">
        <div className="container">
          <div className="awards-heading">
            <FaAward />
            <h2>Our Awards and Achievements</h2>
            <div className="about-line"></div>
          </div>

          <p>
            We continuously strive for quality, excellence and customer
            satisfaction in our certification services.
          </p>
        </div>
      </section>

      {/* INFORMATION CARDS */}
      <section className="about-cards container">

        {/* Contact Card */}
        <div className="about-card">
          <div className="card-icon">
            <FaEnvelopeOpenText />
          </div>
          <h3>We are ready to discuss your queries</h3>
          <a href="/contact" className="about-btn">
            Read More →
          </a>
        </div>

        {/* Career Card */}
        <div className="about-card">
          <div className="card-icon">
            <FaBriefcase />
          </div>
          <h3>Career Opportunities at NewGrow Certification</h3>
          <a href="/career" className="about-btn">
            Read More →
          </a>
        </div>

      </section>

    </div>
  );
}

export default About;