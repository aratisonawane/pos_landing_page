import { Button } from "../../../components/ui/button";
import { BorderBeam } from "../../../components/ui/border-beam";
import { cn } from "../../lib/utils";
import React, { useEffect, useState } from "react";

import {
  FaBars,
  FaTimes,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { getLocalStorageSafe } from "../../store/AuthStore";

const Navbar = () => {
  const userInfo = getLocalStorageSafe("userData");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={cn(
          "w-full fixed top-0 left-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/70 backdrop-blur-md shadow-md text-black"
            : "bg-transparent text-white ",
        )}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to={"/"}>
            <img
              src="/logo.png"
              alt="Logo"
              className="h-14 w-auto cursor-pointer"
            />
          </Link>

          <button
            onClick={() => setIsOpen(true)}
            className="text-3xl md:hidden"
          >
            <FaBars />
          </button>

          <div className="hidden md:flex gap-5 items-center text-lg font-medium">
            <div className="hidden md:flex gap-8 items-center text-lg font-medium">
              <a href="/#hero" className="hover:text-blue-500 transition">
                Home
              </a>
              <a href="#features" className="hover:text-blue-500 transition">
                Features
              </a>
              <a href="#about" className="hover:text-blue-500 transition">
                About
              </a>
              <a
                href="#hardware&service"
                className="hover:text-blue-500 transition"
              >
                Hardware & Services
              </a>
              <a href="#pricing" className="hover:text-blue-500 transition">
                Pricing
              </a>
              <a
                href="#contact"
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-1 rounded-xl transition-all duration-300"
              >
                Contact
              </a>
            </div>

            <Link
              to={userInfo?.id && userInfo?.name ? "/plans" : "/authentication"}
            >
              <button className="relative overflow-hidden text-black font-bold text-md cursor-pointer py-1 px-5 rounded-xl border bg-white">
                {userInfo?.id && userInfo?.name ? "Plans" : "Buy Now"}
                <BorderBeam borderWidth={2} size={40} />
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 pointer-events-none ${
          isOpen ? "bg-black/40 backdrop-blur-sm" : "bg-transparent"
        } transition-all duration-300`}
      ></div>

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-gray-900 text-white z-50 p-6 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <img src="/logo.png" alt="Logo" className="h-14 w-auto" />
          </div>
          <button onClick={() => setIsOpen(false)} className="text-2xl">
            <FaTimes />
          </button>
        </div>

        <nav className="flex flex-col space-y-4 text-lg font-medium">
          <a
            href="#hero"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#features"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Features
          </a>
          <a
            href="#about"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#hardware&service"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Hardware & Services
          </a>
          <a
            href="#pricing"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Pricing
          </a>
          <a
            href="#contact"
            className="hover:text-blue-400 transition"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>

          <Link to={"/authentication"}>
            <button className="relative overflow-hidden text-black font-bold text-md cursor-pointer py-1 px-5 rounded-xl border bg-white">
              Buy Now
              <BorderBeam borderWidth={2} size={40} />
            </button>
          </Link>
        </nav>

        <div className="mt-auto pt-16 text-sm ">
          <p className="text-gray-400">cmeinfotech@email.com</p>
          <p className="font-bold">00 (123) 456 78 90</p>

          <div className="flex gap-4 mt-4 text-xl">
            <a
              href="https://x.com/Cmeinfotech1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="hover:opacity-80 transition"
              style={{ color: "#1DA1F2" }}
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://www.facebook.com/cme.infotech.1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:opacity-80 transition"
              style={{ color: "#3b5998" }}
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://www.instagram.com/cmeinfotech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:opacity-80 transition"
              style={{ color: "#E1306C" }}
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://www.linkedin.com/company/cme-infotech/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:opacity-80 transition"
              style={{ color: "#0077B5" }}
            >
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
