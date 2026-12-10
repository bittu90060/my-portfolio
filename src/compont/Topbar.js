import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

import "./Sidebar.css";

const Topbar = () => {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark",
  );
  const location = useLocation();
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <aside className="sidebar" style={{ fontSize: "12px" }}>
      <div className="premium-toolbar">
        <span className="eyebrow">BK / PORTFOLIO</span>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Switch color theme"
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>
        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={open}
          aria-controls="sidebar-content"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu ☰"}
        </button>
      </div>
      <div
        id="sidebar-content"
        className={open ? "sidebar-content open" : "sidebar-content"}
      >
        <div className="profile-section">
          <div className="image-box">
            <img src="/image/1000473721.png" alt="profile" />
            <span className="online"></span>
          </div>

          <h1>Bittu Kumar</h1>
          <h3 className="fs-6 ">Full Stack MERN Developer</h3>

          <div className="info">
            <p>
              <i className="fa-solid fa-location-dot"></i>
              Siwan, Bihar, India
            </p>
            <p>
              <i className="fa-regular fa-envelope"></i> bitukumar4220@gmail.com
            </p>
            <p>
              <i className="fa-solid fa-phone"></i>
              +919006002823
            </p>
            <a
              href="https://github.com/bittu90060"
              style={{ textDecoration: "none" }}
              target="_blank"
            >
              <p>
                <i className="fa-brands fa-github"></i>
                github.com/bittu90060
              </p>
            </a>
          </div>

          <div className="language">
            <span> Hindi · English</span>
          </div>
        </div>
        <hr />

        <div className="menu">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-house"></i>
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-user"></i>
            <span>About</span>
          </NavLink>

          <NavLink
            to="/skills"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-code"></i>
            <span>Skills</span>
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-suitcase"></i>
            <span>Services</span>
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-folder-open"></i>
            <span>Projects</span>
          </NavLink>

          <NavLink
            to="/dsa"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-laptop-code"></i>
            <span>DSA (C++)</span>
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <i className="fa-solid fa-envelope"></i>
            <span>Contact Me</span>
          </NavLink>
        </div>

        <NavLink to="/experience" className="menu-item">
          <i className="fa-solid fa-briefcase" />
          Experience
        </NavLink>
        <div className="socal mt-3">
          <button className="btn btn-dark">
            <a
              href="https://github.com/bittu90060"
              target="_blank"
              style={{ color: "white" }}
            >
              <i className="fa-brands fa-github"></i>
            </a>
          </button>
          <button className="btn btn-dark">
            <a
              href="https://www.linkedin.com/in/bittu-kumar-19856727b/?isSelfProfile=false"
              target="_blank"
              style={{ color: "white" }}
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </button>
          <button className="btn btn-dark">
            <a
              href="https://www.instagram.com/bittu.kumar.509"
              target="_blank"
              style={{ color: "white" }}
            >
              <i className="fa-brands fa-instagram"></i>
            </a>
          </button>
          <button className="btn btn-dark">
            <a
              href="mailto:bitukuamr4220@gmail.com"
              target="_blank"
              style={{ color: "white" }}
            >
              <i className="fa-solid fa-envelope"></i>
            </a>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Topbar;
