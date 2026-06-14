// src/components/CertificationsSection.jsx
import React from "react";

const certifications = [
  {
    icon: "/assets/images/icons/star.svg",
    text: "NACE CP3 Technologist (Cert #202757)",
  },
  {
    icon: "/assets/images/icons/star.svg",
    text: "DCVG Level 2 Certified by TV Rheinland Middle East",
  },
];

export default function CertificationsSection() {
  return (
    <section className="w-full bg-white py-16 md:py-24">
      {/* Title */}
      <div className="text-center">
        <div className="relative inline-block">
          <span
            className="absolute inset-x-1 bottom-2 h-2.5 translate-y-1 bg-[#FFB326]"
            aria-hidden="true"
          />
          <h2 className="relative z-10 text-3xl font-roboto font-bold text-[#002F61] md:text-4xl">
            Certifications & Credentials
          </h2>
        </div>

        <p className="mt-3 text-base font-hind font-semibold text-[#435D6E] md:text-xl">
          A show case of my professional qualifications and expertise
        </p>
      </div>

      {/* Cards */}
      <div className="mt-12 w-full px-4 md:px-10">
        <div className="mx-auto max-w-4xl space-y-6">
          {certifications.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-5 rounded-2xl border border-[#E3ECF5] border-l-[3px] border-l-[#FFB326] bg-white p-5 shadow-sm"
            >
              {/* Icon */}
              <div className="flex h-14 w-14 min-w-14 items-center justify-center rounded-xl bg-[#FFF4DB]">
                <img
                  src={item.icon}
                  alt="Certification"
                  className="h-10 w-10 object-contain"
                />
              </div>

              {/* Text */}
              <p className="text-lg font-roboto font-bold text-[#002F61]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
