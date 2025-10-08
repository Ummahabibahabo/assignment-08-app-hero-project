import React from "react";
import logoImg from "../assets/logo.png";
import { NavLink } from "react-router";
import vectorImg from "../assets/Vector (4).png";

const Navbar = () => {
  const handleNavbarClick = () => {
    window.open("https://github.com/Ummahabibahabo"); // Play Store URL
  };
  return (
    <div className="navbar bg-base-100 shadow-sm p-5">
      {/* Navbar Start */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          {/* Mobile Dropdown */}
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "underline text-[#632EE3]"
                    : "text-gray-700 hover:underline"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/apps"
                className={({ isActive }) =>
                  isActive
                    ? "underline text-[#632EE3]"
                    : "text-gray-700 hover:underline"
                }
              >
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/installation"
                className={({ isActive }) =>
                  isActive
                    ? "underline text-[#632EE3]"
                    : "text-gray-700 hover:underline"
                }
              >
                Installation
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img className="w-10 h-10" src={logoImg} alt="logo" />
          <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-bold text-lg">
            HERO.IO
          </p>
        </div>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-5">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "underline text-[#632EE3]"
                  : "text-gray-700 hover:underline"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/apps"
              className={({ isActive }) =>
                isActive
                  ? "underline text-[#632EE3]"
                  : "text-gray-700 hover:underline"
              }
            >
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/installation"
              className={({ isActive }) =>
                isActive
                  ? "underline text-[#632EE3]"
                  : "text-gray-700 hover:underline"
              }
            >
              Installation
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Navbar End */}

      <div className="navbar-end">
        <button
          onClick={handleNavbarClick}
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white border-none gap-2 hover:opacity-90"
        >
          <img src={vectorImg} alt="" className="w-5 h-5" />
          Contribute
        </button>
      </div>
    </div>
  );
};

export default Navbar;
