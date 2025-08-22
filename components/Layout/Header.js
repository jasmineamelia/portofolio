import React, { useState, useEffect } from "react";
import { Link as LinkScroll } from "react-scroll";

const Header = () => {
  const [activeLink, setActiveLink] = useState(null);
  const [scrollActive, setScrollActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollActive(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={
          "fixed top-0 w-full z-30 bg-white transition-all " +
          (scrollActive ? "shadow-md pt-0" : "pt-4")
        }
        style={{ boxShadow: scrollActive ? "0 4px 10px rgba(227, 71, 71, 0.1)" : "none" }}
      >
        <nav className="max-w-screen-xl px-6 sm:px-8 lg:px-16 mx-auto grid grid-cols-12 py-3 sm:py-4">
          <div className="col-span-2 flex items-center justify-start">
            <span className="font-semibold text-xl">Jasmine</span>
          </div>

          <ul className="hidden lg:flex col-span-10 text-black-500 items-center justify-end">
            {["About", "Experience", "Skill", "Organizational"].map((section) => (
              <LinkScroll
                key={section}
                activeClass="active"
                to={section}
                spy={true}
                smooth={true}
                duration={1000}
                onSetActive={() => setActiveLink(section)}
                className={
                  "px-4 py-2 mx-2 cursor-pointer inline-block relative " +
                  (activeLink === section
                    ? "text-orange-500 animation-active"
                    : "text-black-500 hover:text-orange-500")
                }
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </LinkScroll>
            ))}
          </ul>
        </nav>
      </header>

      {/* Add padding-top to the main content to avoid overlap */}
      <div className="pt-20">
        {/* Add your content below here */}
      </div>

      {/* Mobile Navigation */}
      <nav className="fixed lg:hidden bottom-0 left-0 right-0 z-20 px-4 sm:px-8 shadow-t">
        <div className="bg-white sm:px-3">
          <ul className="flex w-full justify-between items-center text-black-500">
          {["Abot", "Experience", "Skill", "Organizational"].map((section) => (
              <LinkScroll
                key={section}
                activeClass="active"
                to={section}
                spy={true}
                smooth={true}
                duration={1000}
                onSetActive={() => setActiveLink(section)}
                className={
                  "mx-1 sm:mx-2 px-3 sm:px-4 py-2 flex flex-col items-center text-xs border-t-2 transition-all " +
                  (activeLink === section
                    ? "border-orange-500 text-orange-500"
                    : "border-transparent")
                }
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </LinkScroll>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;

