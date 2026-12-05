import { Link } from "react-router-dom";
import { FaBuilding, FaUserTie, FaUsers } from "react-icons/fa";
import PageBanner from "./PageBanner";
import "./Clients.css";

/*
  ⚠️ SAMPLE LIST: ye Certnexus ke clients hain.
  Website live karne se pehle NewGrow ke apne clients ke naam se badal do.
*/
const CLIENTS = [
  "VITECH EQUIPMENTS PVT LTD.",
  "VISHESHTA ASSOCIATES (OPC) PRIVATE LIMITED",
  "MOREZEN PHARMACEUTICAL PVT. LTD.",
  "OMNISCIENT TREATMENT TECHNOLOGIES PVT LTD",
  "MINERAL EXPLORATION AND CONSULTANCY LIMITED",
  "VISEK INDUSTRIES PRIVATE LIMITED",
  "MUNDLE COATING AND CHEMICAL PVT. LTD",
  "SUSHOBHA FARMMIX PRIVATE LIMITED",
  "CV-E COMMERCE PRIVATE LIMITED",
  "DATA ENGINE PRIVATE LIMITED",
  "NATIONAL SECURITY",
  "INTELLIGENCE AND NATIONAL SECURITY",
  "CORE DE INDUSTRIES",
  "FRIENDS ENGINEERING",
  "AJAY GRAPHICS",
  "SEWA MULTIPURPOSE",
  "S.B MARKETING",
  "ANGEL FORMULATION",
  "SPARSH TECHNOLOGIES",
  "SHRIKRUPA REALTIES",
  "DILHI MANAGEMENT SERVICES",
  "SONA ENTERPRISES",
  "ASHOK INTERNATIONAL",
  "M T C FIBROTECH",
  "MAHVIR ENTERPRISES",
  "FOREEJEE IMPEX",
  "ORANGE CITY ELEVATORS",
  "MAHALAXMI ENTERPRISES",
  "AVS ENTERPRISES",
  "UNITY CORPORATION",
  "FINEWOOD COMPACT",
  "SHRI SAI CHEMICAL",
  "PRIDE SECURITY AND SAFETY SERVICES",
  "RENUKA FOOD PROCESSING AND DAIRY PRODUCT",
  "SHEELA TRADING COMPANY",
  "FORINNES TRADING COMPANY",
  "SWOT SECURITY SERVICES",
  "SHRADDHA SECURITY SERVICES",
  "MANOPUSHP",
  "M SQUARE",
  "SIMBA INNOVATION",
  "KAKADE GROUP OF INDUSTRIES",
  "CENTRAL AGRO TRADERS",
  "TOY RENTALS",
  "CRAZY CNDIES",
  "GURUMAULI ENTERPRISES",
  "MINTECH INDIA SERVICES",
  "OSHNIK MERGE INTO THE OCEAN",
];

export default function Clients() {
  return (
    <div className="cl-page">
      <PageBanner title="Our Clients" crumb="Clients" />

      {/* Client list */}
      <section className="cl-content container">
        <div className="cl-heading">
          <h2>Our Clients</h2>
          <div className="cl-line"></div>
        </div>

        <div className="row g-4">
          {CLIENTS.map((name) => (
            <div className="col-md-6 col-lg-4" key={name}>
              <div className="cl-client">
                <span className="cl-client__icon">
                  <FaBuilding />
                </span>
                <span className="cl-client__name">{name}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="cl-note">Don’t miss anything, keep updated.</p>
      </section>

      {/* Info cards */}
      <section className="cl-cards-wrap">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="cl-card">
                <div className="cl-card__icon">
                  <FaUserTie />
                </div>
                <div>
                  <h3>We are ready to discuss your queries</h3>
                  <Link to="/contact" className="cl-readmore">
                    Read more
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="cl-card">
                <div className="cl-card__icon">
                  <FaUsers />
                </div>
                <div>
                  <h3>Career Opportunities in NewGrow Certification</h3>
                  <Link to="/career" className="cl-readmore">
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