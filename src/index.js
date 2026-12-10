import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import TopBar from "./compont/Topbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./compont/Home";
import About from "./compont/About";
import Skills from "./compont/Skills";
import Services from "./compont/Services";
import Projects from "./compont/Projects";

import DSA from "./compont/DSA";
import Contact from "./compont/Contact";
import Footer from "./compont/Footer";

import "./Responsive.css";
import "./Premium.css";
import Experience from "./compont/Experience";
import { useLocation } from "react-router-dom";
function PageFrame() {
  const location = useLocation();
  return (
    <main className="portfolio-main" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/dsa" element={<DSA />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <TopBar />
      <PageFrame />
      <Footer />
    </BrowserRouter>
  </React.StrictMode>,
);
