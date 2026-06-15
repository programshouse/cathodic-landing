import React from "react";
import profileImg from "../../public/assets/images/hero.png";

const DASHBOARD_URL = "http://dashboard.cpdesignpro.com/";

export default function HeroSection() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="w-full bg-white">
      <div className="flex w-full flex-col items-center px-6 py-8 md:flex-row md:justify-between md:px-10 md:py-12">
        <div className="mb-6 flex flex-1 justify-center md:order-2 md:mb-0 md:justify-end">
          <img
            src={profileImg}
            alt="Islam Mohamed Saleh"
            className="h-64 w-64 rounded-full object-cover md:h-130 md:w-130"
          />
        </div>

        <div className="flex-1 text-center md:order-1 md:space-y-8 md:text-left">
          <h1 className="text-3xl font-roboto font-semibold text-[#002F61] md:text-4xl lg:text-5xl">
            Islam Mohamed Saleh
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-semibold font-roboto text-[#FFB326] md:text-4xl md:mt-2">
            Senior Cathodic Protection Engineer - Certified NACE CP Design Pro # 3
            Technologist
          </p>

          <p className="mt-6 max-w-lg font-semibold font-roboto text-xl leading-relaxed text-[#435D6E] md:mt-4 md:max-w-xl">
            11 years of experience in safeguarding industrial assets through
            advanced corrosion protection solutions.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
              <button
                className="cursor-pointer rounded-lg bg-[#002F61] px-6 py-3 text-lg font-medium font-roboto text-white shadow-sm hover:bg-[#0c1b3a]"
                onClick={() => scrollToSection("projects")}
              >
                View My Work
              </button>

              <button
                className="cursor-pointer rounded-lg border border-[#002F61] px-6 py-3 text-lg font-medium font-roboto text-[#002F61] hover:bg-[#f5f7fb]"
                onClick={() => scrollToSection("contact")}
              >
                Contact Me
              </button>
            </div>

            <div className="flex justify-center md:justify-start">
              <a
                href={DASHBOARD_URL}
                target="_blank"
                rel="noreferrer"
                className="cursor-pointer rounded-lg bg-[#002F61] text-white px-6 py-3 text-lg font-medium font-roboto text-center "
              >
                Access CP Design Pro Dashboard
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
