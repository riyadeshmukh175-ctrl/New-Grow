import "./HomeSections.css";
import PageBanner from "./PageBanner";
import { INDUSTRIES } from "./HomeSections";

export default function Industries() {
  return (
    <>
      <PageBanner title="Industries We Served" crumb="Industries" />

      {/* Home page wale industries section jaisa hi (same hs- classes) */}
      <div className="hs">
        <section className="hs-section hs-section--tint">
          <div className="container">
            <h2 className="hs-title">Industries We Served</h2>
            <div className="row g-4 hs-industries">
              {INDUSTRIES.map((name) => (
                <div className="col-md-6 col-lg-4" key={name}>
                  <div className="hs-industry">
                    <svg
                      className="hs-industry__icon"
                      viewBox="0 0 24 24"
                      width="40"
                      height="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                    </svg>
                    <span className="hs-industry__name">{name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}