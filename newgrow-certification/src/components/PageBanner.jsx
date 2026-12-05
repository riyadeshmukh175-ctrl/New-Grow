import React from "react";
import { Link } from "react-router-dom";
import "./PageBanner.css";

/*
  Use:  <PageBanner title="About Director" crumb="Director" />
  Alag image chahiye to:  <PageBanner title="..." crumb="..." image="/images/gallery-banner.jpg" />
*/
function PageBanner({ title, crumb, image = "/images/page-banner.jpg" }) {
  return (
    <section
      className="pb-banner"
      style={{ "--pb-image": `url("${image}")` }}
    >
      <div className="pb-inner">
        <h1>{title}</h1>
        <p className="pb-breadcrumb">
          <Link to="/">Home</Link>
          <span className="pb-sep">/</span>
          <span>{crumb || title}</span>
        </p>
      </div>
    </section>
  );
}

export default PageBanner;