import { Link } from "react-router-dom";
import "./CompanyProfile.css";
import PageBanner from "./PageBanner";

// Company ka naam ek hi jagah
const COMPANY_NAME = "NewGrow Certification";

const Icon = ({ children, size = 64 }) => (
    <svg
        className="cp-card__icon"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        {children}
    </svg>
);

export default function CompanyProfile() {
    return (
        <main className="cp">
            <PageBanner title="Company Profile" />

            <section className="cp-content">
                <div className="container">
                    <header className="cp-head">
                        <h2 className="cp-title">Company Profile</h2>
                        <span className="cp-dots" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                            <i />
                        </span>
                    </header>

                    <p>
                        {COMPANY_NAME} is a leader in ISO certification, offering
                        comprehensive support to businesses aiming to meet globally
                        recognized standards for quality, safety, security, and
                        environmental impact. With extensive industry experience, we work
                        with organizations across various sectors to establish effective
                        management systems that comply with ISO standards and improve
                        operational performance.
                    </p>

                    <p>
                        We specialize in a full range of ISO certifications, including ISO
                        9001 for Quality Management, ISO 14001 for Environmental
                        Management, ISO 45001 for Occupational Health and Safety, and ISO
                        27001 for Information Security, among others. From initial
                        consultations to certification audits, our team provides expert
                        guidance through every phase of the certification journey.
                    </p>

                    <h2 className="cp-sub">Our Approach</h2>

                    <p>
                        Our approach centers on customized support. We recognize that every
                        organization has unique challenges and needs, and our certified
                        auditors and consultants bring both expertise and dedication to
                        address these specifics. Our services include training, internal
                        audits, and ongoing support, all aimed at building resilient and
                        effective management systems that add value and ensure compliance.
                    </p>
                </div>
            </section>

            {/* Do cards: aadhe safed section par, aadhe dark band par */}
            <section className="cp-cta">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-6">
                            <div className="cp-card cp-lift h-100">
                                <Icon>
                                    <path d="M4 5h16v10H9l-5 4z" />
                                    <path d="M8 9h8M8 12h5" />
                                </Icon>
                                <div>
                                    <h3>We are ready to discuss your queries</h3>
                                    <Link to="/contact" className="cp-readmore">
                                        Read more
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="cp-card cp-lift h-100">
                                <Icon>
                                    <path d="M3 17l6-6 4 4 8-8" />
                                    <path d="M15 7h6v6" />
                                </Icon>
                                <div>
                                    <h3>Career Opportunities in {COMPANY_NAME}</h3>
                                    <Link to="/career" className="cp-readmore">
                                        Read more
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}