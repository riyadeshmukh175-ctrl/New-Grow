import React from "react";
import { Link } from "react-router-dom";
import { FaUserTie, FaUsers } from "react-icons/fa";
import "./AboutDirector.css";
import PageBanner from "./PageBanner";

/* ====== Yahan NewGrow ke director ki details bharo ====== */
const NAME = "Vinod Kolhe"; // <-- NewGrow ke director ka asli naam
const YEARS = "15";           // <-- experience (years)
const PHOTO = "/images/director.jpg"; // public/images/director.jpg (photo nahi chahiye to "" kar do)

function AboutDirector() {
  return (
    <div className="ad-page">
      {/* Banner */}
      <PageBanner title="About Director" crumb="Director" />

      {/* About text */}
      <section className="ad-content container">
        <div className="row align-items-center g-5">
          {PHOTO && (
            <div className="col-lg-4">
              <img src={PHOTO} alt={NAME} className="ad-photo" />
            </div>
          )}

          <div className={PHOTO ? "col-lg-8" : "col-12"}>
            <h2 className="ad-title">About Director</h2>
            <div className="ad-line"></div>

            <p className="ad-text">
              {NAME} is the Managing Director of NewGrow Certification, a
              leading player in the certification industry. With over {YEARS}{" "}
              years of experience in business leadership and strategy, {NAME}{" "}
              has been instrumental in driving the company's growth and
              innovation.
            </p>

            <p className="ad-text">
              {NAME} is a visionary leader and Director of NewGrow
              Certification, a leading certification company. With over {YEARS}{" "}
              years of experience in ISO certification and management, {NAME}{" "}
              has been instrumental in shaping the company's strategic
              direction and driving its growth.
            </p>
          </div>
        </div>
      </section>

      {/* Info cards */}
      <section className="ad-cards-wrap">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="ad-card">
                <div className="ad-card-icon">
                  <FaUserTie />
                </div>
                <div>
                  <h3>We are ready to discuss your queries</h3>
                  <Link to="/contact" className="ad-readmore">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="ad-card">
                <div className="ad-card-icon">
                  <FaUsers />
                </div>
                <div>
                  <h3>Career Opportunities in NewGrow Certification</h3>
                  <Link to="/career" className="ad-readmore">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutDirector;