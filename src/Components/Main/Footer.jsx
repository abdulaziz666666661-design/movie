import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      {/* top footer */}
      <div className="flex items-start justify-between px-[80px] py-[50px] border-b border-gray-500 flex-wrap gap-10">
        <ul className="leading-[25px]">
          <h3 className="font-semibold mb-2 hover:cursor-pointer">Home</h3>
          <li className="text-gray-400 hover:cursor-pointer">Categories</li>
          <li className="text-gray-400 hover:cursor-pointer">Devices</li>
          <li className="text-gray-400 hover:cursor-pointer">Pricing</li>
          <li className="text-gray-400 hover:cursor-pointer">FAQ</li>
        </ul>

        <ul className="leading-[25px]">
          <h3 className="font-semibold mb-2 hover:cursor-pointer">Movies</h3>
          <li className="text-gray-400 hover:cursor-pointer">Genres</li>
          <li className="text-gray-400 hover:cursor-pointer">Trending</li>
          <li className="text-gray-400 hover:cursor-pointer">New Release</li>
          <li className="text-gray-400 hover:cursor-pointer">Popular</li>
        </ul>

        <ul className="leading-[25px]">
          <h3 className="font-semibold mb-2 hover:cursor-pointer">Shows</h3>
          <li className="text-gray-400 hover:cursor-pointer">Genres</li>
          <li className="text-gray-400 hover:cursor-pointer">Trending</li>
          <li className="text-gray-400 hover:cursor-pointer">New Release</li>
          <li className="text-gray-400 hover:cursor-pointer">Popular</li>
        </ul>

        <ul className="leading-[25px]">
          <h3 className="font-semibold mb-2 hover:cursor-pointer">Support</h3>
          <li className="text-gray-400 hover:cursor-pointer">Contact Us</li>
        </ul>

        <ul className="leading-[25px]">
          <h3 className="font-semibold mb-2 hover:cursor-pointer">Subscription</h3>
          <li className="text-gray-400 hover:cursor-pointer">Plans</li>
          <li className="text-gray-400 hover:cursor-pointer">Features</li>
        </ul>

        <ul className="leading-[25px]">
          <h3 className="font-semibold mb-2 hover:cursor-pointer">Connect With Us</h3>
        </ul>
      </div>

      {/* bottom footer */}
      <div className="flex items-center justify-between px-[80px] py-5 flex-wrap gap-5">
        <h5 className="text-gray-400 text-sm">
          ©2023 StreamVibe, All Rights Reserved
        </h5>

        <div className="flex items-center gap-[30px]">
          <h5 className="text-gray-400 text-sm cursor-pointer hover:text-white">
            Terms of Use
          </h5>
          <h5 className="text-gray-400 text-sm cursor-pointer hover:text-white">
            Privacy Policy
          </h5>
          <h5 className="text-gray-400 text-sm cursor-pointer hover:text-white">
            Cookie Policy
          </h5>
        </div>
      </div>
    </footer>
  );
};

export default Footer;