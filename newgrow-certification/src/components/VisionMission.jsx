import { Link } from "react-router-dom";
import "./VisionMission.css";
import { FaUserTie, FaUsers } from "react-icons/fa";
import PageBanner from "./PageBanner";

function VisionMission() {
  return (
    <>
      {/* ===== Banner ===== */}
      <PageBanner title="Our Mission & Vision" crumb="Mission & Vision" />

      {/* ===== Mission & Vision ===== */}
      <section className="vm-content container">
        <div className="vm-block">
          <h2>Mission</h2>
          <p>
            To assist organizations in achieving ISO certification through
            customized, sustainable solutions that foster excellence and growth.
          </p>
          <div className="vm-dots">
            <span></span>
            <span></span>
            <span className="active"></span>
            <span></span>
            <span></span>
          </div>
        </div>

        <div className="vm-block">
          <h2>Vision</h2>
          <p>
            To be a globally respected provider of ISO certification, known for
            our commitment to quality, integrity, and client success.
          </p>
          <div className="vm-dots">
            <span></span>
            <span></span>
            <span className="active"></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </section>

      {/* ===== Info cards ===== */}
      <section className="vm-cards-wrap">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="vm-card">
                <div className="vm-card-icon">
                  <FaUserTie />
                </div>
                <div>
                  <h3>We are ready to discuss your queries</h3>
                  <Link to="/contact" className="vm-readmore">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="vm-card">
                <div className="vm-card-icon">
                  <FaUsers />
                </div>
                <div>
                  <h3>Career Opportunities in NewGrow Certification</h3>
                  <Link to="/career" className="vm-readmore">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default VisionMission;