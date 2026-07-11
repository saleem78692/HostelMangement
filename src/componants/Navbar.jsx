import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

function Navbar({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const activeStyle = ({ isActive }) =>
    `px-4 py-1 rounded-full font-medium transition-all duration-300 ${
      isActive
        ? "bg-teal-600 text-white shadow-md shadow-teal-200"
        : "text-slate-600 hover:text-teal-600 hover:bg-teal-50/50"
    }`;

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2 group">

            <div className="text-teal-700">
              <span className="text-2xl font-bold ">
              HMS
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            <NavLink to="/" className={activeStyle}>Home</NavLink>
            <NavLink to="/rooms" className={activeStyle}>Rooms</NavLink>
            <NavLink to="/about" className={activeStyle}>About</NavLink>
            <NavLink to="/contact" className={activeStyle}>Contact</NavLink>
            {user && (
              <NavLink to="/my-bookings" className={activeStyle}>My Bookings</NavLink>
            )}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="px-5 py-2 text-sm font-medium text-slate-650 hover:text-teal-600 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-5 py-2 rounded-full bg-teal-600 text-white hover:bg-teal-700 transition-all duration-300 text-sm font-medium shadow-sm"
              >
                Register
              </Link>
            </div>
          </div>

      
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-teal-600 focus:outline-none transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

 
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-b border-slate-100 py-4 px-6 space-y-3 shadow-lg absolute w-full left-0 transition-all duration-300">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-xl text-base font-medium ${
                isActive ? "bg-teal-50 text-teal-600" : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/rooms"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-xl text-base font-medium ${
                isActive ? "bg-teal-50 text-teal-600" : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            Rooms
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-xl text-base font-medium ${
                isActive ? "bg-teal-50 text-teal-600" : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-xl text-base font-medium ${
                isActive ? "bg-teal-50 text-teal-600" : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            Contact
          </NavLink>
          {user && (
            <NavLink
              to="/my-bookings"
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-xl text-base font-medium ${
                  isActive ? "bg-teal-50 text-teal-600" : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              My Bookings
            </NavLink>
          )}

          <div className="pt-4 border-t border-slate-100">
            <div className="flex flex-col space-y-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 text-sm"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-700 text-sm shadow-sm"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;