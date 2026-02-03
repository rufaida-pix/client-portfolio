import React from "react";
import "./home.css";
// import video1 from "../../assets/vid.mp4";
import video1 from "../../assets/vide.mp4";

const Home = () => {
  return (
    <section
      id="home"
      className="hero d-flex align-items-center"
    >
      {/* Background Video */}
      <video
        className="bg-video"
        src={video1}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="overlay"></div>

      <div className="container">
        <div className="row">
          <div className="col-lg-7 col-md-12 hero-content fade-up">
            <h1>Ibtisam Salman</h1>
            <h2>SEO Expert</h2>

            <a
              href="/resume/ibtisamsalman.pdf"
              download="Ibtisam_Resume.pdf"
              className="btn resume-btn mt-5"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
