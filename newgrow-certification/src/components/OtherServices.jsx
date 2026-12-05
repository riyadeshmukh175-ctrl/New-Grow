import React from "react";
import "./OtherServices.css";
import { FaCertificate, FaArrowRight } from "react-icons/fa";
import PageBanner from "./PageBanner";

const services = [
  "MSME/SSI Registration, Gumasta",
  "NSIC Registration",
  "MPCB (Maharashtra Pollution Control Board)",
  "FSSAI/Food Licence for Hotel & Restaurant Bar/Drug Licence",
  "Bar Code, Trade Mark & Logo Registration",
  "PWD, Labour & Factory Licence",
  "Import Export Licence",
  "GEM Registration",
  "Pest Control Licence/Pasara Licence",
  "Company Registration (PVT. LTD./LLP/PUBLIC Company/MLM Company)",
  "Partnership Registration/One Person Company/NBFC Company",
  "NGO Registration/Trust/Society/Section 8 Company",
  "MEDHA Registration/MNRE Registration",
  "RERA Registration",
  "Software Services/Web Design Development/Website",
  "Project Loan/CC/OD/HL/LAP Project Report",
  "Project Subsidy",
  "GST Registration & Return/IT Return/Accounting & Taxation",
  "ESIC/PF & PT",
  "Other All Industrial Registration"
];

function OtherServices() {
  return (
    <div className="other-services-page">

      <PageBanner title="Our Services" crumb="Services" />

      <section className="other-services-content container">

        <div className="other-services-heading">
          <span>OUR SERVICES</span>
          <h2>Professional & Dedicated Services</h2>
          <p>
            We provide professional registration, licensing,
            compliance and business support services.
          </p>
        </div>

        <div className="other-services-grid">

          {services.map((service, index) => (
            <div className="other-service-card" key={index}>

              <div className="other-service-icon">
                <FaCertificate />
              </div>

              <h3>{service}</h3>

              <a href="/contact" className="other-know-more">
                To Know More <FaArrowRight />
              </a>

              <a href="/contact" className="other-apply-btn">
                Apply Now
              </a>

            </div>
          ))}

        </div>

      </section>
    </div>
  );
}

export default OtherServices;