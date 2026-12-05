import React from "react";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import "./Footer.css";

const USEFUL_LINKS = [
  { name: "About Us", path: "/about" },
  { name: "Clients", path: "/clients" },
  { name: "Company Profile", path: "/company-profile" },
  { name: "Career", path: "/career" },
  { name: "Vision & Mission", path: "/vision-mission" },
  { name: "About Director", path: "/about-director" },
];

const OTHER_LINKS = [
  { name: "ISO Standards", path: "/iso-standards" },
  { name: "Industries", path: "/industries" },
  { name: "Photo Gallery", path: "/gallery" },
  { name: "Other Services", path: "/other-services" },
  { name: "Application Form", path: "/application-form" },
  { name: "Contact Us", path: "/contact" },
];

const SOCIAL = [
  { name: "Facebook", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "Linkedin", href: "#" },
  { name: "Youtube", href: "#" },
];

function LinkList({ links }) {
  return (
    <ul className="nf-links">
      {links.map((l) => (
        <li key={l.path}>
          <Link to={l.path}>
            <FaChevronRight aria-hidden="true" />
            <span>{l.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Footer() {
  return (
    <footer className="nf">
      <div className="nf-container">

        {/* About Company */}
        <div className="nf-box">
          <h3>About Company</h3>

          <address className="nf-address">
            NewGrow Certification
            <br />
            Plot No. 95 Grishma Appt., Near TVS Indrayani Showroom,
            Suyog Nagar, Nagpur-440015
            <br />
            <a href="tel:+919561147406">+91 9561147406</a>
            {" | "}
            <a href="tel:+919373392462">+91 9373392462</a>
            <br />
            <a href="mailto:newgrow2018@gmail.com">newgrow2018@gmail.com</a>
          </address>
        </div>

        {/* Useful Links */}
        <div className="nf-box">
          <h3>Useful Links</h3>
          <LinkList links={USEFUL_LINKS} />
        </div>

        {/* Others Links */}
        <div className="nf-box">
          <h3>Others Links</h3>
          <LinkList links={OTHER_LINKS} />
        </div>

      </div>

      {/* Bottom: copyright + social */}
      <div className="nf-bottom">
        <div className="nf-bottom-inner">
          <p>
            <span className="nf-copy">© {new Date().getFullYear()}</span>
            {" "}NewGrow Certification, All Rights Reserved.
          </p>
        </div>

        <div className="nf-social">
          {SOCIAL.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;