import React from "react";
import FooterLogo from "../Logo/FooterLogo";
import { NavLink } from "react-router";
import { FaFacebook, FaLinkedin, FaYoutube, FaYoutubeSquare } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";


const Footer = () => {
      const navItems = (
    <>
      <li><NavLink to='/'>Home</NavLink></li>
      <li><NavLink to='/coverage'>Coverage</NavLink></li>
      <li><NavLink to='/about'>About</NavLink></li>
    </>
  );
  return (
    <footer className="footer footer-horizontal footer-center bg-[#0b0b0b]  text-primary-content p-10">
      <aside>
        <FooterLogo/>
        <p className="font-normal max-w-8/12 mx-auto">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to business shipments — we deliver on time, every time.
        </p>
       <div className="py-6 border-y border-dashed border-primary w-full mt-6">

       
            <ul className="font-medium gap-6  lg:flex items-center justify-center">
                {navItems}
            </ul>
       </div>
      </aside>
      <nav>
        <div className="grid grid-flow-col gap-4">
          <a>
            <FaLinkedin size={30} fill="#0b79b5" />

          </a>
          <a>
            <BsTwitterX size={30} fill="white"/>

          </a>
          <a>
            <FaFacebook size={30} fill="#0b79b5"/>

          </a>
          <a>
            <FaYoutube size={30} fill="red"/>
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
