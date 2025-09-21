import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from 'react-router-dom';

import Home from "../home";
import Logo from "../assets/image/logo.png";

function Navbar() {
  const [navOpen, setNavOpen] = useState(false);

  const toggleNav = () => {
    setNavOpen(!navOpen);
  };

  return (
    <nav className="flex justify-between p-5 bg-[#973030] text-white top-0 fixed w-full z-20 md:justify-around">
      <div className="flex items-center">
        <img className="w-12 h-12" src={Logo} alt="Logo" />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden gap-15 md:flex items-center text-lg font-medium">
        <Link to='/' className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Home</Link>
        <Link to='/about' className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">About</Link>
        <Link to='/events' className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Event</Link>
        <Link to='/contact' className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Contact</Link>
        <Link to='/result' className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Result</Link>
      </div>

      {/* Mobile Menu Button */}
      <button onClick={toggleNav} className="md:hidden">
        {navOpen ? <FaTimes className="w-8 h-8" /> : <FaBars className="w-8 h-8" />}
      </button>

      {/* Mobile Side Navigation */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-[#973030] transform transition-transform duration-300 ease-in-out z-30 ${navOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
        <div className="flex justify-end p-5">
          <button onClick={toggleNav}>
            <FaTimes className="w-8 h-8 text-white" />
          </button>
        </div>
        <div className="flex flex-col gap-5 p-5 text-xl font-medium">
          <Link to='/' onClick={toggleNav} className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Home</Link>
          <Link to='/about' onClick={toggleNav} className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">About</Link>
          <Link to='/events' onClick={toggleNav} className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Event</Link>
          <Link to='/contact' onClick={toggleNav} className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Contact</Link>
          <Link to='/result' onClick={toggleNav} className="hover:bg-[#E878B4] hover:text-white p-2 rounded-lg">Result</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;