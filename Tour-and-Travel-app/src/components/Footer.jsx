import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaMapMarkerAlt,
  FaPhoneAlt, FaEnvelope
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 
    px-6 md:px-12 lg:px-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h2 className="text-3xl font-bold text-blue-500">
            TravelGo
          </h2>
          <p className="mt-4 text-gray-400 leading-7">
            Discover amazing destinations and unforgettable adventures with our
            carefully planned travel packages.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>
          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white cursor-pointer transition">
              Home
            </li>
            <li className="hover:text-white cursor-pointer transition">
              About
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Tours
            </li>
            <li className="hover:text-white cursor-pointer transition">
              Contact
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>
          <div className="space-y-4 text-gray-400">
            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-500" />
              Islamabad, Pakistan
            </p>
            <p className="flex items-center gap-3">
              <FaPhoneAlt className="text-blue-500" />
              +92 300 1234567
            </p>
            <p className="flex items-center gap-3">
              <FaEnvelope className="text-blue-500" />
              info@travelgo.com
            </p>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-5">
            Follow Us
          </h3>
          <div className="flex gap-4 text-2xl">
            <FaFacebook className="hover:text-blue-500 cursor-pointer transition" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />
            <FaTwitter className="hover:text-sky-400 cursor-pointer transition" />
            <FaLinkedin className="hover:text-blue-400 cursor-pointer transition" />
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-10 
      pt-6 text-center text-gray-500">
        © 2026 TravelGo. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer