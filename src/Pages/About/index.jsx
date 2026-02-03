
import React from "react";
import "./about.css";
import image3 from "../../assets/ibi.jpeg";
// import image5 from "../../assets/lap.jpeg";
import image5 from "../../assets/seo.jpeg";
// import image5 from "../../assets/seoo.jpeg";

const About = () => {
  return (
    <div className="aboutt container-fluid">

      {/* ABOUT ME */}
      <h1 className="head">ABOUT ME</h1>
      <hr className="hrz" />

      <div className="row align-items-center py-5">

        {/* TEXT */}
        <div className="col-lg-6 col-md-12 text-center fade-up">
          <p className="para mx-auto">
           I am a passionate SEO Specialist with hands-on experience in improving
        website visibility, organic traffic, and search engine rankings.
        <br /><br />
        I specialize in On-Page SEO, Off-Page SEO, Technical SEO, and Core Web
        Vitals optimization to help businesses grow sustainably through search
        engines.
        <br /><br />
        My approach focuses on keyword research, content optimization, technical
        audits, website speed improvement, and Local SEO strategies to drive
        real, measurable results. I follow Google best practices to ensure
        long-term ranking success.
          </p>
        </div>

        {/* IMAGE */}
        <div className="col-lg-6 col-md-12 text-center fade-right">
          <img src={image3} className="img-fluid about-img" alt="about" />
        </div>

      </div>

      {/* GROWTH MINDSET */}
      <h1 className="head">GROWTH MINDSET</h1>
      <hr className="hrzz" />

      <div className="row align-items-center py-5">

        <div className="col-lg-6 col-md-12 text-center fade-left">
          <p className="paraa mx-auto">
               I continuously stay updated with Google algorithm changes, SEO trends,
        and data-driven strategies. I believe in constant learning, testing, and
        optimizing to deliver better rankings, traffic, and conversions for
        clients.
          </p>
        </div>

        <div className="col-lg-6 col-md-12 text-center fade-up">
          <img src={image5} className="img-fluid about-img" alt="growth" />
        </div>
      </div>
    </div>
  );
};

export default About;
