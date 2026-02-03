import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-brand">
          <h2>Ibtisam Salman</h2>
          <p>SEO Expert</p>
        </div>

        {/* CENTER */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            {/* <a href="https://github.com/ibtisam " target="_blank"><FaGithub /></a> */}
            <a href="https://www.linkedin.com/in/muhammad-ibtisam-salman-617100362" target="_blank"><FaLinkedin /></a>
            <a href="mailto:ibtisamsalmanseo@gmail.com"><FaEnvelope /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Ibtisam Salman. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
