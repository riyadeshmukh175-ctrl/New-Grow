import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe, FaPaperPlane } from "react-icons/fa";
import PageBanner from "./PageBanner";
import "./Contact.css";

/*
  Form ka message NewGrow ki email par Web3Forms ke through jata hai (backend nahi chahiye).
  Access key .env file me rakho:   VITE_WEB3FORMS_KEY=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
*/
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ type: "idle", text: "" }); // idle | sending | success | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!ACCESS_KEY) {
      setStatus({
        type: "error",
        text: "Form abhi set up nahi hai. Kripya hume seedha call ya email karein.",
      });
      return;
    }

    setStatus({ type: "sending", text: "Sending your message…" });

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: form.subject
            ? `Website enquiry: ${form.subject}`
            : "New enquiry from NewGrow website",
          from_name: "NewGrow Website",
          name: form.name,
          email: form.email, // reply isi par jayega
          phone: form.phone,
          message: form.message,
          botcheck: "", // spam trap
        }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus({
          type: "success",
          text: "Thank you! Your message has been sent. We will contact you soon.",
        });
        setForm(EMPTY);
      } else {
        setStatus({
          type: "error",
          text: "Message nahi ja paya. Kripya dobara try karein ya hume call karein.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Kripya internet check karke dobara try karein.",
      });
    }
  };

  const sending = status.type === "sending";

  return (
    <div className="ct-page">
      <PageBanner title="Contact Us" crumb="Contact" />

      <section className="ct-content container">
        <div className="ct-heading">
          <span>GET IN TOUCH</span>
          <h2>Feel free to contact us</h2>
          <div className="ct-line"></div>
        </div>

        <div className="row g-5">
          {/* Info */}
          <div className="col-lg-5">
            <ul className="ct-info">
              <li>
                <span className="ct-info__icon"><FaMapMarkerAlt /></span>
                <div>
                  <h3>Address</h3>
                  <p>
                    NewGrow Certification, Plot No. 95 Grishma Appt., Near TVS
                    Indrayani Showroom, Suyog Nagar, Nagpur-440015
                  </p>
                </div>
              </li>
              <li>
                <span className="ct-info__icon"><FaPhoneAlt /></span>
                <div>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+919561147406">+91 9561147406</a>
                    <br />
                    <a href="tel:+919373392462">+91 9373392462</a>
                    <br />
                    <a href="tel:07123591527">0712-3591527</a>
                  </p>
                </div>
              </li>
              <li>
                <span className="ct-info__icon"><FaEnvelope /></span>
                <div>
                  <h3>Email</h3>
                  <p><a href="mailto:newgrow2018@gmail.com">newgrow2018@gmail.com</a></p>
                </div>
              </li>
              <li>
                <span className="ct-info__icon"><FaGlobe /></span>
                <div>
                  <h3>Website</h3>
                  <p>newgrow.in</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Form */}
          <div className="col-lg-7">
            <form className="ct-form" onSubmit={onSubmit}>
              <h3>Send us a message</h3>

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="ct-name">Your Name *</label>
                  <input id="ct-name" name="name" type="text" required
                         value={form.name} onChange={onChange} autoComplete="name" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="ct-email">Your Email *</label>
                  <input id="ct-email" name="email" type="email" required
                         value={form.email} onChange={onChange} autoComplete="email" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="ct-phone">Phone Number *</label>
                  <input id="ct-phone" name="phone" type="tel" required
                         pattern="[0-9+\-\s]{8,15}" title="Valid phone number likhein"
                         value={form.phone} onChange={onChange} autoComplete="tel" />
                </div>
                <div className="col-md-6">
                  <label htmlFor="ct-subject">Subject</label>
                  <input id="ct-subject" name="subject" type="text"
                         placeholder="e.g. ISO 9001 Certification"
                         value={form.subject} onChange={onChange} />
                </div>
                <div className="col-12">
                  <label htmlFor="ct-message">Message *</label>
                  <textarea id="ct-message" name="message" rows="5" required
                            value={form.message} onChange={onChange} />
                </div>
              </div>

              <button type="submit" className="ct-submit" disabled={sending}>
                {sending ? "Sending…" : <>Send Message <FaPaperPlane /></>}
              </button>

              <p
                className={`ct-status ct-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}