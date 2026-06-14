import React from "react";

const expertiseItems = [
  {
    icon: "/assets/images/icons/1.svg",
    title: "Corrosion & Field Inspection",
    text: [
      "Specialist in advanced inspection and field survey methods: DCVG, CIPS, PCM and soil resistivity, with hands-on leadership of field testing, coating repair, and asset performance analysis for hundreds of kilometers of pipelines and critical site assets.",
      "Managed hardware inspection, interference testing, maintenance, troubleshooting, and detailed reporting, with a strong record of proactive problem-solving.",
    ],
  },
  {
    icon: "/assets/images/icons/2.svg",
    title: "Cathodic Protection",
    text: [
      "Over 11 years of progressive experience as a certified NACE CP3 Technologist in the field of cathodic protection and corrosion for pipelines, tanks, power plants, concrete structures, and major industrial assets.",
      "Managing new and existing CP systems for both offshore and onshore facilities and overseeing multi-disciplinary technical teams.",
    ],
  },
  {
    icon: "/assets/images/icons/3.svg",
    title: "Project Management, Consulting & Client Relations",
    text: [
      "Direct experience in project planning, engineering design (NACE, ISO, DNV), procurement, technical and commercial bidding for CP tenders, and client interfacing.",
      "Managed technical support during all project phases, worked with international suppliers, and oversaw comprehensive survey reporting and system performance assessments.",
    ],
  },
  {
    icon: "/assets/images/icons/4.svg",
    title: "Project Experience",
    text: [
      "Led and delivered large-scale CP projects for renowned oil, gas, energy companies and retrofitting projects.",
      "Extensive experience designing, installing, commissioning, and maintaining sacrificial anode and impressed current CP systems for storage tanks, pipelines, terminals, refineries, water and wastewater stations, airports, and power plants.",
      "Conducted and coordinated international CP surveys and project services in Iraq, Sudan, and KSA.",
    ],
  },
  {
    icon: "/assets/images/icons/5.svg",
    title: "Technical Training & Professional Development",
    text: [
      "Provided expert cathodic protection and coating inspection training based on NACE standards for engineers and technicians across the Middle East and Africa.",
      "Conducted basic, advanced, and specialized courses and workshops for leading firms.",
    ],
  },
  {
    icon: "/assets/images/icons/6.svg",
    title: "Software & Digital Skills",
    text: [
      "Proficient in MS Word, MS PowerPoint, MS Outlook, MS Excel, AutoCAD, and Adobe Acrobat for engineering documentation, reporting, and digital project management.",
    ],
  },
];

export default function ExpertiseSection() {
  return (
    <section className="w-full bg-white py-8 md:py-24">
      <div className="text-center">
        <div className="relative inline-block">
          <span
            className="absolute inset-x-1 bottom-2 h-2 translate-y-1  bg-[#FFB326]"
            aria-hidden="true"
          />
          <h2 className="relative z-10 text-3xl font-hind font-bold text-[#002F61] md:text-4xl">
            My Expertise
          </h2>
        </div>
      </div>

      <div className="mt-15 w-full px-4 md:px-10">
        <div className="mx-auto max-w-7xl grid gap-15 md:grid-cols-3">
          {expertiseItems.map((item) => (
            <div
              key={item.title}
              className="flex h-full min-h-[260px] md:min-h-[300px] flex-col rounded-2xl bg-[#F5F7FA] p-6 md:p-4 shadow-sm"
            >
              <div className="mb-4 flex flex-col gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF4DB]">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-6 w-6 object-contain"
                  />
                </div>
                <h3 className="text-lg font-roboto font-semibold text-[#002F61]">
                  {item.title}
                </h3>
              </div>

              <div className="space-y-2 text-sm  font-roboto leading-relaxed text-[#435D6E]">
                {item.text.map((p, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#435D6E]" />
                    <p className="flex-1">{p}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
