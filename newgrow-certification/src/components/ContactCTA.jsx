import { Link } from "react-router-dom";
import { FaHandshake, FaPhoneAlt, FaEnvelope, FaArrowRight } from "react-icons/fa";
import "./ContactCTA.css";

const COMPANY = {
  name: "NewGrow Certification",
  address: "Plot No. 95 Grishma Appt., Near TVS Indrayani Showroom, Suyog Nagar, Nagpur-440015",
  phone: { label: "+91 9561147406", href: "tel:+919561147406" },
  email: "newgrow2018@gmail.com",
};

export default function ContactCTA() {
  return (
    <section className="cta">
      <div className="cta-oval">
        <FaHandshake className="cta-icon" aria-hidden="true" />
        <span className="cta-small">feel free to</span>
        <h2 className="cta-title">CONTACT US</h2>

        <p className="cta-address">
          {COMPANY.name}
          <br />
          {COMPANY.address}
        </p>

        <div className="cta-contact">
          <a href={COMPANY.phone.href}>
            <FaPhoneAlt aria-hidden="true" /> {COMPANY.phone.label}
          </a>
          <span className="cta-divider" aria-hidden="true"></span>
          <a href={`mailto:${COMPANY.email}`}>
            <FaEnvelope aria-hidden="true" /> {COMPANY.email}
          </a>
        </div>

        <Link to="/contact" className="cta-btn">
          APPOINTMENT <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}