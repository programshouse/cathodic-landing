import React from "react";
import aboutImg from "../../public/assets/images/about.jpg"; 

export default function AboutSection() {
  return (
    <section className="w-full bg-white py-10 md:py-24">
      <div className="text-center">
        <div className="relative inline-block">
          <span
            className="absolute inset-x-1 bottom-2 h-2.5 translate-y-1 bg-[#FFB326]"
            aria-hidden="true"
          />
          <h2 className="relative z-10 text-3xl font-hind font-bold text-[#002F61] md:text-4xl">
            About Me
          </h2>
        </div>
      </div>

      <div className="mt-25 w-full px-4 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start">
          <div className="relative flex-1 flex justify-center md:justify-start">
            <div className="hidden md:block absolute -top-6 -left-5 h-px w-70 bg-[#8FB3F2]" />
            <div className="hidden md:block absolute -top-6 -left-5 h-72 w-px bg-[#8FB3F2]" />
            <div className="hidden md:block absolute -bottom-10 right-20 h-px w-80 bg-[#8FB3F2]" />
            <div className="hidden md:block absolute -bottom-10 right-20 h-100 w-px bg-[#8FB3F2]" />

            <div className="hidden md:grid absolute -top-7 right-13 grid-cols-6 gap-4">
              {Array.from({ length: 36 }).map((_, i) => (
                <span
                  key={i}
                  className="h-1 w-1 rounded-full bg-[#7EA68C] "
                />
              ))}
            </div>

            <div className="overflow-hidden rounded-xl -mt-15 md:mt-0 bg-white md:ml-2 ">
              <img
                src={aboutImg}
                alt="Field work"
                className="h-120 w-full max-w-md object-cover"
              />
            </div>
          </div>

          <div className="relative flex-1">
            <h3 className="text-2xl font-roboto font-bold text-[#002F61] md:text-4xl">
              +11 Years Of Experience
            </h3>

            <div className="mt-4 space-y-5 text-md font-roboto font-semibold max-w-md leading-relaxed text-[#435D6E] md:text-base">
              <p>
                Specialized in the design, implementation, and management of CP
                systems, Islam has successfully led numerous projects in oil &amp;
                gas, power generation, and infrastructure. His expertise spans
                advanced corrosion inspection techniques, project management, and
                the development of specialized training programs.
              </p>
              <p>
                Certified as a NACE CP #3 Technologist and TÜV Rheinland DCVG
                Level 2, Islam brings a robust technical foundation combined with
                practical, hands-on experience. He is dedicated to delivering
                innovative and cost-effective solutions that extend the lifespan
                of critical assets and enhance operational safety.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
