import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#973030] text-white py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10">
          {/* About Us */}
          <div className="flex-1 mb-8 md:mb-0">
            <h3 className="font-bold text-lg mb-3 text-[#E878B4]">About Us</h3>
            <p className="text-sm leading-relaxed">
              St Pauls College is dedicated to nurturing excellence, character, and leadership in every student. We provide a holistic education in a safe and supportive environment.
            </p>
          </div>
          {/* Contact Info */}
          <div className="flex-1 mb-8 md:mb-0">
            <h3 className="font-bold text-lg mb-3 text-[#E878B4]">Contact Info</h3>
            <ul className="text-sm space-y-1">
              <li>123 College Road, City, State</li>
              <li>Phone: +234 800 123 4567</li>
              <li>Email: info@stpaulscollege.edu.ng</li>
            </ul>
          </div>
          {/* Quick Links */}
          <div className="flex-1 mb-8 md:mb-0">
            <h3 className="font-bold text-lg mb-3 text-[#E878B4]">Quick Links</h3>
            <ul className="space-y-1">
              <li>
                <Link to="/" className="hover:text-[#E878B4] transition">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E878B4] transition">About</Link>
              </li>
              <li>
                <Link to="/event" className="hover:text-[#E878B4] transition">Events</Link>
              </li>
              <li>
                <Link to="/result" className="hover:text-[#E878B4] transition">Check Result</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E878B4] transition">Contact</Link>
              </li>
            </ul>
          </div>
          {/* Social Media */}
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-3 text-[#E878B4]">Follow Us</h3>
            <div className="flex flex-col items-center md:items-start space-y-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-[#E878B4] flex items-center space-x-2">
                <i className="fab fa-facebook-f"></i>
                <span>Facebook</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-[#E878B4] flex items-center space-x-2">
                <i className="fab fa-twitter"></i>
                <span>Twitter</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-[#E878B4] flex items-center space-x-2">
                <i className="fab fa-instagram"></i>
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-[#E878B4] pt-4 text-center text-xs text-[#E878B4]">
          &copy; {new Date().getFullYear()} St Pauls College. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
