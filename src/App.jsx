import React, { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExpertiseSection from "./components/ExpertiseSection";
import FeaturedProjectsSection from "./components/FeaturedProjectsSection";
import ConnectSection from "./components/ConnectSection";
import CertificationsSection from "./components/CertificationsSection";

function App() {
  const [active, setActive] = useState("Home");

  const handleNavClick = (sectionId, label) => {
    setActive(label);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Navbar active={active} onNavClick={handleNavClick} />

      <main>
        <section id="home">
          <HeroSection />
        </section>

        <section id="about">
          <AboutSection />
        </section>

        <section id="expertise">
          <ExpertiseSection />
        </section>

        <section id="projects">
          <FeaturedProjectsSection />
        </section>
        <CertificationsSection />
        <section id="contact">
          <ConnectSection />
        </section>
      </main>
    </>
  );
}

export default App;
