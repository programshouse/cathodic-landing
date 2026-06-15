import React, { useState } from "react";
import logo from "../../public/assets/images/icons/logo.png";

const links = ["Home", "Expertise", "Projects", "Contact"];

const linkToId = {
  Home: "home",
  Expertise: "expertise",
  Projects: "projects",
  Contact: "contact",
};


const DASHBOARD_URL = "http://dashboard.cpdesignpro.com/";

export default function Navbar({ active = "Home", onNavClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (link) => {
    const sectionId = linkToId[link];
    if (onNavClick && sectionId) {
      onNavClick(sectionId, link);
    }
    setIsOpen(false);
  };


  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
      <div className="mx-auto flex w-full max-w-8xl items-center px-4 py-3 md:px-6">
        <div className="flex flex-1 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 overflow-hidden bg-white">
            <img
              src={logo}
              alt="CP Design logo"
              className="h-full w-full object-contain"
            />
          </div>

          <span className="text-md font-semibold font-roboto2 text-[#002F61]">
            CP Design
          </span>
        </div>

        <div className="hidden flex-1 items-center justify-center gap-8 text-lg font-roboto md:flex">
          {links.map((link) => {
            const isActive = link === active;
            return (
              <button
                key={link}
                className="relative cursor-pointer pb-1 text-sm font-medium text-[#002F61] transition-opacity"
                onClick={() => handleLinkClick(link)}
              >
                {link}
                {isActive && (
                  <span className="absolute inset-x-0 bottom-0 mx-auto h-0.5 w-10 bg-[#002F61]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden flex-1 items-center justify-end gap-5 text-sm font-roboto md:flex">
          <a
            href={DASHBOARD_URL}
            target="_blank"
            rel="noreferrer"
            className="cursor-pointer rounded-lg border border-[#002F61] px-6 py-2 font-medium text-center text-[#002F61] hover:bg-[#f5f7fb]"
          >
            Access CP Design Pro Dashboard
          </a>
        </div>

        <button
          className="ml-auto inline-flex items-center justify-center rounded-md border border-gray-200 p-2 text-[#002F61] md:hidden cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-[#002F61]" />
            <span className="block h-0.5 w-5 bg-[#002F61]" />
            <span className="block h-0.5 w-5 bg-[#002F61]" />
          </div>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col items-center gap-2 text-sm font-roboto text-center">
            {links.map((link) => {
              const isActive = link === active;
              return (
                <button
                  key={link}
                  className={`w-full max-w-xs rounded-md px-2 py-2 cursor-pointer ${
                    isActive
                      ? "font-semibold text-[#002F61]"
                      : "text-gray-700 hover:text-[#002F61]"
                  }`}
                  onClick={() => handleLinkClick(link)}
                >
                  {link}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col items-center gap-2 text-sm font-roboto">
            <a
              href={DASHBOARD_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full max-w-xs cursor-pointer rounded-lg border border-[#002F61] px-4 py-2 font-medium text-[#002F61] hover:bg-[#f5f7fb]"
            >
              Access CP Design Pro Dashboard
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
