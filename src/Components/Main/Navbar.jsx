import React from "react";
import { NavLink } from "react-router-dom";
import { FaBell, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav
      className="
        fixed top-0 w-full z-[100]
        flex items-center justify-between
        px-[50px] py-[10px]
        bg-gradient-to-b
        from-black
        via-black/80
        to-black/50
      "
    >
      {/* logo */}
      <div className="w-[150px] h-[100px] flex items-center justify-center">
        <img
          src="/public/Logo (1).png"
          alt="Logo"
          className="w-full h-1/2 object-contain"
        />
      </div>

      {/* menu */}
      <ul
        className="
          flex items-center justify-between gap-5
          px-[30px]
          w-[610px] h-[70px]
          bg-[#0F0F0F]
          border-4 border-[#3a3a3a]
          rounded-[15px]
          text-white
        "
      >
        <li>
          <NavLink to="/" className="hover:text-white">
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/movies" className="hover:text-white">
            Movies & Shows
          </NavLink>
        </li>
        <li>
          <NavLink to="/support" className="hover:text-white">
            Support
          </NavLink>
        </li>
        <li>
          <NavLink to="/sobscription" className="hover:text-white">
            Sobscription
          </NavLink>
        </li>

        <button
          className="
            px-6 py-4
            bg-red-600 text-white
            rounded-md
            hover:bg-white hover:text-red-600
            transition
            cursor-pointer
          "
        >
          Logout
        </button>
      </ul>

      {/* icons */}
      <div className="flex items-center gap-5 text-white">
        <NavLink to="/search">
          <FaSearch className="text-2xl cursor-pointer" />
        </NavLink>

        <FaBell className="text-2xl cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;