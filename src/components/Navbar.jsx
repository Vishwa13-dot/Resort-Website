import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaLeaf, FaBars, FaTimes } from "react-icons/fa";
import hotel from "../data";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLink = ({ isActive }) =>
    isActive
      ? "text-emerald-700 font-semibold"
      : "text-gray-700 hover:text-emerald-700 transition";

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">

        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-emerald-700"
        >
          <FaLeaf />
          {hotel.hotelName}
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <NavLink to="/" className={navLink}>
            Home
          </NavLink>

          <NavLink to="/about" className={navLink}>
            About
          </NavLink>

          <NavLink to="/rooms" className={navLink}>
            Rooms
          </NavLink>

          <NavLink to="/facilities" className={navLink}>
            Facilities
          </NavLink>

          <NavLink to="/pricing" className={navLink}>
            Pricing
          </NavLink>

          <NavLink
            to="/booking"
            className="bg-emerald-700 text-white px-5 py-2 rounded-lg hover:bg-emerald-800 transition"
          >
            Book Now
          </NavLink>

        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-emerald-700"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">

          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 hover:bg-gray-100"
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 hover:bg-gray-100"
          >
            About
          </NavLink>

          <NavLink
            to="/rooms"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 hover:bg-gray-100"
          >
            Rooms
          </NavLink>

          <NavLink
            to="/facilities"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 hover:bg-gray-100"
          >
            Facilities
          </NavLink>

          <NavLink
            to="/pricing"
            onClick={() => setMenuOpen(false)}
            className="block px-6 py-4 hover:bg-gray-100"
          >
            Pricing
          </NavLink>

          <NavLink
            to="/booking"
            onClick={() => setMenuOpen(false)}
            className="block m-4 text-center bg-emerald-700 text-white py-3 rounded-lg"
          >
            Book Now
          </NavLink>

        </div>
      )}
    </header>
  );
}

export default Navbar;