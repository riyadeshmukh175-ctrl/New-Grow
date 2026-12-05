import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./components/About";
import Contact from "./components/Contact";
import Career from "./components/Career";
import ISOStandards from "./components/ISOStandards";
import HomeSections from "./components/HomeSections";
import OtherServices from "./components/OtherServices";
import CompanyProfile from "./components/CompanyProfile";
import VisionMission from "./components/VisionMission";
import AboutDirector from "./components/AboutDirector";
import Industries from "./components/Industries";
import Clients from "./components/Clients";
import ApplicationForm from "./components/ApplicationForm";
import Gallery from "./components/Gallery";




function Home() {
  return (
    <>
      {/* Hero banner (pehle se bana hua) */}
      <section className="welcome-section">
        <img src="/images/ISO-banner.webp" alt="ISO Certification Banner" />

        <div className="banner-content">
          <h1>
            We Are An Internationally Acknowledged
            ISO Certification Body
          </h1>

          <p>
            Your Trusted Partner for Quality Certification.
            Committed to Excellence and Global Standards.
          </p>

          <button>Read More →</button>
        </div>
      </section>

      {/* Baaki saare home page sections */}
      <HomeSections />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/career" element={<Career />} />
          <Route path="/iso-standards" element={<ISOStandards />} />
          <Route path="/other-services" element={<OtherServices />} />
          <Route path="/company-profile" element={<CompanyProfile />} />
          <Route path="/vision-mission" element={<VisionMission />} />
          <Route path="/about-director" element={<AboutDirector />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/application-form" element={<ApplicationForm />} />
          <Route
            path="/application-form-bemc"
            element={
              <ApplicationForm
                title="Application Form – BEMC"
                file="/downloads/application-form-bemc.pdf"
              />
            }
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;