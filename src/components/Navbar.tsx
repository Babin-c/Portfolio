import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../Css/Navbar.css'

const Navbar: React.FC = () => {
  return (
    <div className="Main-nav fixed-top">
      <nav className="navbar navbar-expand-lg px-3">
        <a className="navbar-brand text-warning" href="#">
          Babin's <span className="text-white">Portfolio.</span>
          {/* <img src="/Images/Logo-babin.png" alt="Babin's Logo" className="navbar-logo" /> */}

        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebarNav"
          aria-controls="sidebarNav"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse navitems" id="navbarNav">
          <ul className="navbar-nav ms-auto d-none d-lg-flex">
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="/">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="/about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="/gallery">
                Gallery
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="/services">
                Services
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="/contact">
                Contact Me
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <div
        className="offcanvas offcanvas-end bg-dark text-light"
        tabIndex={-1}
        id="sidebarNav"
        aria-labelledby="sidebarNavLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title text-warning" id="sidebarNavLabel">
            Menu
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="#home">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="#about">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="#projects">
                Projects
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light Navbar-main" href="#contact">
                Contact Me
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
