import React from "react";

const Footer = () => {
  return (
    <div className="bg-white-300 pt-44 pb-24">
      <div className="max-w-screen-xl w-full mx-auto px-6 sm:px-8 lg:px-16 grid grid-rows-6 sm:grid-rows-1 grid-flow-row sm:grid-flow-col grid-cols-3 sm:grid-cols-12 gap-4">
        {/* Social Media */}
        <div className="row-span-2 sm:col-span-4 col-start-1 col-end-4 sm:col-end-5 flex flex-col items-start ">
          <div className="flex w-full mt-2 mb-8 -mx-2">
            <div className="mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md">
              {/* <img
                src="/assets/Icon/facebook.svg"
                alt="Facebook"
                className="h-6 w-6"
              /> */}
            </div>
            <div className="mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md">
              {/* <img
                src="/assets/Icon/twitter.svg"
                alt="Twitter"
                className="h-6 w-6"
              /> */}
            </div>
            <div className="mx-2 bg-white-500 rounded-full items-center justify-center flex p-2 shadow-md">
              {/* <img
                src="/assets/Icon/instagram.svg"
                alt="Instagram"
                className="h-6 w-6"
              /> */}
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default Footer;
