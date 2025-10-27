import React from "react";
import { FaGem, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import footerBg from "../../../assets/homepage/footer.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-900 via-yellow-900 to-amber-950 text-white mt-20 relative overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${footerBg})` }}
      ></div>

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/80 via-yellow-950/80 to-amber-900/80"></div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-600/5 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/5 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-6">
              <div className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 p-4 rounded-2xl shadow-lg">
                <FaGem className="text-4xl text-white" />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-3 tracking-wide">
              Mickeo Parfum
            </h3>
            <p className="text-amber-200/80 leading-relaxed">
              Your trusted source for premium fragrances. Discover timeless
              elegance in every bottle.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-4 text-yellow-200">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
                >
                  Shop All Perfumes
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
                >
                  Our Brands
                </a>
              </li>
              <li>
                <a
                  href="/profile"
                  className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
                >
                  My Account
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-4 text-yellow-200">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <FaMapMarkerAlt className="text-yellow-400 flex-shrink-0" />
                <span className="text-amber-200/80">
                  123 Luxury Avenue, City
                </span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <FaPhone className="text-yellow-400 flex-shrink-0" />
                <span className="text-amber-200/80">+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3">
                <FaEnvelope className="text-yellow-400 flex-shrink-0" />
                <span className="text-amber-200/80">
                  info@eleganceparfum.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-amber-700/50 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-amber-200/60 text-sm">
            © 2025 Mickeo Parfum. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm">
            <a
              href="#"
              className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-amber-200/80 hover:text-yellow-200 transition-colors duration-300"
            >
              Shipping Info
            </a>
          </div>
        </div>

        {/* Crafted with love */}
        <div className="text-center mt-8 pt-8 border-t border-amber-700/30">
          <p className="text-amber-200/50 text-sm">
            Crafted with passion for luxury fragrances
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
