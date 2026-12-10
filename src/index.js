import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import Projects from "./compont/Projects";
import Skills from "./compont/Skills";
import Services from "./compont/Services";
import Experience from "./compont/Experience";
import DSA from "./compont/DSA";
import "./Aurora.css";
const resume =
  "https://docs.google.com/document/d/1xf_OUvzzSifPp5oy8B_6Nd11DueNhOsWE3QVqH_jIk4";
const links = [
  ["/", "Home", "होम"],
  ["/about", "About", "परिचय"],
  ["/skills", "Skills", "कौशल"],
  ["/services", "Services", "सेवाएँ"],
  ["/projects", "Projects", "प्रोजेक्ट्स"],
  ["/experience", "Experience", "अनुभव"],
  ["/dsa", "DSA", "डीएसए"],
  ["/contact", "Contact", "संपर्क"],
];
function Intro() {
  return (
    <>
      <section className="aurora-hero">
        <div>
          <span className="kicker">● DEVELOPER / CREATOR / LEARNER</span>
          <h1>
            Building digital
            <br />
            experiences<span className="gradient"> that matter.</span>
          </h1>
          <p>
            Hi, I'm Bittu Kumar — a Full Stack MERN Developer and BCA (AI & ML)
            student. I build responsive web applications with thoughtful
            interfaces and reliable backend systems.
          </p>
          <div className="actions">
            <NavLink className="primary" to="/projects">
              Explore my work ↗
            </NavLink>
            <a href={resume + "/edit"} target="_blank" rel="noreferrer">
              View resume
            </a>
            <a
              href={resume + "/export?format=pdf"}
              target="_blank"
              rel="noreferrer"
            >
              ↓ Download PDF
            </a>
          </div>
        </div>
        <div className="portrait">
          <img src="/image/1000473721.png" alt="Bittu Kumar" />
          <div className="portrait-label">
            <strong>Bittu Kumar</strong>
            <span>Full Stack Developer</span>
          </div>
        </div>
      </section>
      <div className="strip">
        {["React.js", "Node.js", "MongoDB", "Express.js", "C++", "Python"].map(
          (x) => (
            <span key={x}>{x}</span>
          ),
        )}
      </div>
      <section className="home-grid">
        <article>
          <span className="kicker">01 / ABOUT</span>
          <h2>Curiosity meets code.</h2>
          <p>
            Passionate about full-stack development, AI and problem solving.
          </p>
          <NavLink to="/about">More about me ↗</NavLink>
        </article>
        <article>
          <span className="kicker">02 / EXPERIENCE</span>
          <h2>Learning by building.</h2>
          <p>MetaSkillGroup · Auspify Technologies</p>
          <NavLink to="/experience">Career journey ↗</NavLink>
        </article>
        <article>
          <span className="kicker">03 / CERTIFICATIONS</span>
          <h2>Always improving.</h2>
          <p>Delta Full Stack Web Development · DSA in C++</p>
          <NavLink to="/skills">Explore skills ↗</NavLink>
        </article>
      </section>
    </>
  );
}
function About() {
  return (
    <>
      <h1>
        About <span className="gradient">me.</span>
      </h1>
      <section className="home-grid">
        <article>
          <h2>Bittu Kumar</h2>
          <p>
            Full Stack MERN Developer from Bihar, India. Interested in modern
            web applications, AI and machine learning.
          </p>
          <p>Languages: Hindi and English.</p>
        </article>
        <article>
          <h2>Education</h2>
          <p>BCA (AI & ML) · Uttaranchal University · 2024 – Present</p>
          <p>Class 12 · Z.A. Islamia P.G. College · 2019</p>
          <p>Class 10 · Gaya Das Kabir High School · 2016</p>
        </article>
        <article>
          <h2>Certifications</h2>
          <p>Delta Full Stack Web Development — Apna College</p>
          <p>Data Structures & Algorithms in C++</p>
        </article>
      </section>
    </>
  );
}
function Contact() {
  return (
    <section className="contact-new">
      <span className="kicker">LET'S CONNECT</span>
      <h1>
        Have an idea?
        <br />
        <span className="gradient">Let's build it.</span>
      </h1>
      <p>Explore my work or connect through my professional profiles.</p>
      <div className="actions">
        <a
          className="primary"
          href="https://github.com/bittu90060"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/bittu-kumar-19856727b/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn ↗
        </a>
         <a
          href="https://www.instagram.com/bittu.kumar.509/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram ↗
        </a>
      </div>
    </section>
  );
}
function App() {
  const [light, setLight] = useState(
    () => localStorage.getItem("aurora-theme") === "light",
  );
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
    localStorage.setItem("aurora-theme", light ? "light" : "dark");
  }, [light]);
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  return (
    <>
      <header className="nav-shell">
        <NavLink className="brand" to="/">
          BK<span>✳</span>
        </NavLink>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          Menu ☰
        </button>
        <nav className={open ? "nav-open" : ""}>
          {links.map(([path, en, h]) => (
            <NavLink end={path === "/"} key={path} to={path}>
              {hi ? h : en}
            </NavLink>
          ))}
        </nav>
        <div className="controls">
          <button onClick={() => setHi(!hi)}>{hi ? "EN" : "हिंदी"}</button>
          <button
            aria-label="Toggle color theme"
            onClick={() => setLight(!light)}
          >
            {light ? "☾" : "☀"}
          </button>
        </div>
      </header>
      <main className="aurora-main" key={loc.pathname}>
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/services" element={<Services />} />
          <Route
            path="/projects"
            element={
              <>
                <h1>
                  Selected <span className="gradient">work.</span>
                </h1>
                <Projects />
              </>
            }
          />
          <Route path="/experience" element={<Experience />} />
          <Route path="/dsa" element={<DSA />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Intro />} />
        </Routes>
      </main>
      <footer className="aurora-footer">
        © {new Date().getFullYear()} Bittu Kumar{" "}
        <span>Designed to keep learning ✳</span>
      </footer>
    </>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
