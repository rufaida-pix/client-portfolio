import { Link, useLocation } from "react-router-dom";
import "./header.css";
const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return (
    <nav
      className={`navbar navbar-expand-lg ${
        isHome ? "custom-navbar" : "navbar-about"
      }`}
    >
      <div className="container-fluid">
        {/* TOGGLE BUTTON */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        {/* MENU */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              {isHome ? (
                <a className="nav-link" href="#about">About</a>
              ) : (
                <Link className="nav-link" to="/about">About</Link>
              )}
            </li>
            <li className="nav-item">
              {isHome ? (
                <a className="nav-link" href="#portfolio">Portfolio</a>
              ) : (
                <Link className="nav-link" to="/portfolio">Portfolio</Link>
              )}
            </li>
            <li className="nav-item">
              {isHome ? (
                <a className="nav-link" href="#projects">Projects</a>
              ) : (
                <Link className="nav-link" to="/projects">Projects</Link>
              )}
            </li>
            <li className="nav-item">
              {isHome ? (
                <a className="nav-link" href="#contact">Contact</a>
              ) : (
                <Link className="nav-link" to="/contact">Contact</Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
