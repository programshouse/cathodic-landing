import React from "react";

const projects = [
  {
    title: "CIPS survey",
    image: "/assets/images/CIP.png",
  },
  {
    title: "Conferences",
    image: "/assets/images/CONFERENCE.png",
  },
  {
    title: "CP Survey",
    image: "/assets/images/CP.png",
  },
  {
    title: "Multi Cultures",
    image: "/assets/images/MULTI.jpg",
  },
  {
    title: "PCM Survey",
    image: "/assets/images/PCM.jpg",
  },
];

export default function FeaturedProjectsSection() {
  return (
    <section className="w-full bg-white py-10 ">
      <div className="text-center">
        <div className="relative inline-block">
          <span
            className="absolute inset-x-1 bottom-2 h-2.5 translate-y-1 bg-[#FFB326]"
            aria-hidden="true"
          />
          <h2 className="relative z-10 text-3xl font-hind font-bold text-[#002F61] md:text-4xl">
            Featured Projects
          </h2>
        </div>
      </div>

      <div className="mt-10 w-full px-4 md:px-10">
        <div className="mx-auto max-w-5xl w-full flex flex-col gap-12">
          <div className="grid gap-13 md:grid-cols-3 place-items-center">
            {projects.slice(0, 3).map((project) => (
              <div
                key={project.title}
                className="flex w-full max-w-[300px] flex-col rounded-3xl border border-[#E3ECF5] bg-white p-3 shadow-sm"
              >
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-100 w-full object-cover aspect-3/2"
                  />
                </div>
                <p className="mt-4 px-1 text-lg font-roboto font-semibold text-[#002F61]">
                  {project.title}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-13">
            {projects.slice(3).map((project) => (
              <div
                key={project.title}
                className="flex w-full max-w-[300px] flex-col rounded-3xl border border-[#E3ECF5] bg-white p-3 shadow-sm"
              >
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-100 w-full aspect-3/2 object-cover"
                  />
                </div>
                <p className="mt-4 px-1 text-lg font-roboto font-semibold text-[#002F61]">
                  {project.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
