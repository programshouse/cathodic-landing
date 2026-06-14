import React from "react";

export default function ConnectSection() {
  return (
    <section className="w-full bg-[#E9EBEE] py-10 md:py-18">
      <div className="text-center">
        <div className="relative inline-block">
          <span
            className="absolute inset-x-1 bottom-2 h-2.5 translate-y-1 bg-[#FFB326]"
            aria-hidden="true"
          />
          <h2 className="relative z-10 text-3xl font-hind font-bold text-[#002F61] md:text-4xl">
            Let’s Connect
          </h2>
        </div>

        <p className="mt-6 text-md md:text-xl font-roboto font-bold text-[#002F61]">
          I’m always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision.
        </p>

        <p className="mt-2 text-md md:text-lg font-roboto font-semibold text-[#002F61]">
          Feel free to reach out.
        </p>
      </div>

      <div className="mt-14 w-full px-4 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <img
                src="/assets/images/icons/phone.svg"
                alt="Phone"
                className="h-6 w-6"
              />
              <h3 className="text-xl font-roboto font-bold text-[#002F61]">
                Phone
              </h3>
            </div>

            <a
              href="tel:+201113718843"
              className="text-sm font-semibold font-roboto text-[#435D6E] hover:text-[#002F61]"
            >
              +201113718843
            </a>
            <a
              href="tel:+9647875690176"
              className="text-sm font-semibold font-roboto text-[#435D6E] hover:text-[#002F61]"
            >
              +9647875690176
            </a>
          </div>

          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <img
                src="/assets/images/icons/email.svg"
                alt="Email"
                className="h-7 w-7"
              />
              <h3 className="text-xl font-roboto font-bold text-[#002F61]">
                Email
              </h3>
            </div>

            <a
              href="mailto:islam.saleh30@yahoo.com"
              className="text-sm font-semibold font-roboto text-[#435D6E] hover:text-[#002F61]"
            >
              islam.saleh30@yahoo.com
            </a>
            <a
              href="mailto:islam.saleh3030@gmail.com"
              className="text-sm font-semibold font-roboto text-[#435D6E] hover:text-[#002F61]"
            >
              islam.saleh3030@gmail.com
            </a>
          </div>

          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <img
                src="/assets/images/icons/linkedin.svg"
                alt="LinkedIn"
                className="h-7 w-7"
              />
              <h3 className="text-xl font-roboto font-bold text-[#002F61]">
                Linked In
              </h3>
            </div>

            <a
              href="https://www.linkedin.com/in/islam-saleh-714323aa/"
              target="_blank"
              className="text-sm font-semibold font-roboto text-[#435D6E] hover:text-[#002F61] underline"
            >
              https://www.linkedin.com/in/islam-saleh-714323aa/
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
