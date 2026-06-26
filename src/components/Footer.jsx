import {FaLeaf, FaMapMarkerAlt, FaPhoneAlt} from "react-icons/fa";
import hotel from "../data";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-emerald-400">
          <FaLeaf />
          <h2>{hotel.hotelName}</h2>
        </div>
        {/* Contact */}
        <div className="flex flex-col md:flex-row items-center gap-6 text-gray-300 text-sm">
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-emerald-400" />
            <span>{hotel.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-emerald-400" />
            <span>{hotel.phone}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 py-3 text-center text-gray-400 text-sm">
        © 2026 {hotel.hotelName}. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;