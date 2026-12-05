import React from "react";
import "./ISOStandards.css";
import { FaCertificate, FaArrowRight } from "react-icons/fa";
import PageBanner from "./PageBanner";

const serviceGroups = [
  {
    title: "ISO Certification",
    items: [
      { name: "ISO 9001:2015 (QMS)", desc: "Quality Management System" },
      { name: "ISO 14001 (EMS)", desc: "Environmental Management System" },
      { name: "OHSAS 18001 / 45001", desc: "Occupational Health and Safety Management System" },
      { name: "ISO 22000 (FSMS)", desc: "Food Safety Management System" },
      { name: "HACCP", desc: "Hazard Analysis & Critical Control Points" },
      { name: "ISO 20000-1 (ITSM)", desc: "Information Technology - Service Management" },
      { name: "ISO 22301 (BCMS)", desc: "Business Continuity Management System" },
      { name: "ISO/IEC 27001 (ISMS)", desc: "Information Security Management System" },
      { name: "ISO 50001 (EMS)", desc: "Energy Management System" },
      { name: "ISO/TS 16949 (QMS)", desc: "Requirements for Automotive Production" },
      { name: "ISO 13485", desc: "Medical Devices - Quality Management System" },
      { name: "ISO 30000", desc: "Ship and Marine Technology - Ship Recycling Management System" },
      { name: "ISO 22716 / GMP", desc: "Good Manufacturing Practices" },
      { name: "CE Marking", desc: "Certificate of Compliance" },
      { name: "BIFMA", desc: "Level 1, 2, 3" },
      { name: "GREEN GUARD", desc: "Certificate" },
      { name: "ORGANIC", desc: "Certificate" },
      { name: "FDA", desc: "Certificate" },
      { name: "ISI Marking", desc: "BIS" }
    ]
  }
];

function ISOStandards() {
  return (
    <div className="iso-page">

      <PageBanner title="ISO Standards" />

      <section className="iso-content container">

        <div className="iso-heading">
          <span>OUR SERVICES</span>
          <h2>ISO Certification</h2>
          <div className="iso-line"></div>
        </div>

        {serviceGroups.map((group, index) => (
          <div className="iso-category" key={index}>

            <h2 className="iso-category-title">
              {group.title}
            </h2>

            <div className="iso-grid">
              {group.items.map((item, itemIndex) => (
                <div className="iso-card" key={itemIndex}>

                  <div className="iso-card-icon">
                    <FaCertificate />
                  </div>

                  <h3>{item.name}</h3>
                  <p className="iso-card-desc">{item.desc}</p>

                  <a href="/contact" className="iso-know-more">
                    To know more <FaArrowRight />
                  </a>

                  <a href="/contact" className="iso-apply-btn">
                    Apply Now
                  </a>

                </div>
              ))}
            </div>

          </div>
        ))}

      </section>
    </div>
  );
}

export default ISOStandards;