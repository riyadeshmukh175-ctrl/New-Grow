
import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import {
    FaPhoneAlt,
    FaEnvelope,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTwitter,
    FaYoutube,
    FaChevronDown,
} from "react-icons/fa";

const menuItems = [
    {
        title: "Company",
        links: [
            { name: "About Us", path: "/about" },
            { name: "Company Profile", path: "/company-profile" },
            { name: "Vision & Mission", path: "/vision-mission" },
            { name: "About Director", path: "/about-director" },
        ],
    },
    {
        title: "Services",
        links: [
            { name: "ISO-Standards", path: "/iso-standards" },
            { name: "Others Services", path: "/other-services" },
        ],
    },
    {
        title: "Media",
        links: [
            { name: "Gallery", path: "/gallery" },
            { name: "Video", path: "/video" },
        ],
    },
    {
        title: "Download",
        links: [
            { name: "Application Form", path: "/application-form" },
            { name: "Application Form – BEMC", path: "/application-form-bemc" },
        ],
    },
];

function Navbar() {
    return (
        <>
            {/* TOP CONTACT BAR */}
            <div className="top-header">
                <div className="container-fluid px-lg-5 px-3">
                    <div className="top-header-content">
                        <div className="contact-info">
                            <a href="tel:+919561147406">
                                <FaPhoneAlt /> +91 9561147406
                            </a>

                            <a href="mailto:newgrow2018@gmail.com">
                                <FaEnvelope /> newgrow2018@gmail.com
                            </a>
                        </div>

                        <div className="social-icons">
                            <a href="#" aria-label="Twitter"><FaTwitter /></a>
                            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                            <a href="#" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                            <a href="#" aria-label="YouTube"><FaYoutube /></a>
                        </div>
                    </div>
                </div>
            </div>

            {/* MAIN NAVBAR */}
            <nav className="navbar navbar-expand-lg main-navbar">
                <div className="container-fluid px-lg-4 px-3">

                    <div className="brand">
                        <img
                            src="/images/newgrow-logo.webp"
                            alt="NewGrow Logo"
                        />
                        <div className="brand-name">
                            <h4>NEWGROW</h4>
                            <span>CERTIFICATION</span>
                        </div>
                    </div>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#newgrowNavbar"
                        aria-controls="newgrowNavbar"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="newgrowNavbar">

                        <ul className="navbar-nav ms-auto align-items-lg-center">

                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>

                            {menuItems.map((menu) => (
                                <li className="nav-item dropdown custom-dropdown" key={menu.title}>

                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        {menu.title}
                                        <FaChevronDown className="dropdown-arrow" />
                                    </a>

                                    <ul className="dropdown-menu">
                                        {menu.links.map((link) => (
                                            <li key={link.path}>
                                                <Link className="dropdown-item" to={link.path}>
                                                    {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>

                                </li>
                            ))}

                            <li className="nav-item">
                                <Link className="nav-link" to="/industries">Industries</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/clients">Clients</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/career">Career</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact Us</Link>
                            </li>

                        </ul>

                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
