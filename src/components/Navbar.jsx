import React, { useState } from "react";
import { NavLink } from "react-router";
import {
  FaChartLine,
  FaHome,
  FaServicestack,
  FaTags,
  FaEnvelope,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: <FaHome />,
    },
    {
      name: "Services",
      path: "/services",
      icon: <FaServicestack />,
    },
    {
      name: "Pricing",
      path: "/pricing",
      icon: <FaTags />,
    },
    {
      name: "Contact",
      path: "/contact",
      icon: <FaEnvelope />,
    },
  ];

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 transition ${
      isActive ? "text-blue-400" : "text-slate-300 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-2xl font-bold">
          <span className="bg-blue-500 p-2 rounded-xl">
            <FaChartLine className="text-white text-lg" />
          </span>Moula<span className="text-blue-400">Ali</span>
        </NavLink>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} className={navLinkClass}>
                {item.icon}
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink
          to="/contact"
          className="hidden md:flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-full font-medium transition"
        >
          <FaEnvelope />
          Get Started
        </NavLink>

        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="md:hidden text-3xl"
        >
          {openMenu ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {openMenu && (
        <div className="md:hidden px-6 pb-5 space-y-4 text-slate-300 bg-slate-900">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setOpenMenu(false)}
              className={navLinkClass}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;