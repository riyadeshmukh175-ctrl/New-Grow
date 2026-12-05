import { FaFileDownload, FaFilePdf } from "react-icons/fa";
import PageBanner from "./PageBanner";
import "./ApplicationForm.css";

/*
  Ek hi component dono pages ke liye:
    <ApplicationForm />                                   -> /application-form
    <ApplicationForm title="Application Form – BEMC"
                     file="/downloads/application-form-bemc.pdf" />   -> /application-form-bemc
  PDF/Word file public/downloads/ folder me rakho.
*/
export default function ApplicationForm({
  title = "Application Form",
  file = "/downloads/application-form.pdf",
}) {
  return (
    <div className="af-page">
      <PageBanner title={title} />

      <section className="af-content container">
        <div className="af-heading">
          <h2>Download {title}</h2>
          <div className="af-line"></div>
        </div>

        <div className="af-card">
          <span className="af-card__icon">
            <FaFilePdf />
          </span>
          <div className="af-card__body">
            <h3>{title}</h3>
            <p>Download the form, fill it in and send it to us to begin your certification.</p>
          </div>
          <a href={file} download className="af-btn">
            <FaFileDownload /> Download
          </a>
        </div>
      </section>
    </div>
  );
}