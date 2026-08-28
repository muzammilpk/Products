import React from "react";
import { NavLink } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <nav className="bg-white dark:bg-gray-900 text-black dark:text-white transition-colors duration-300">
        <div className="flex justify-between max-w-7xl mx-auto px-4 sm:px-6">
          <ul className="flex py-4 space-x-6">
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/products">Products</NavLink>
            </li>
            <li>
              <NavLink to="/addproduct">Add Products</NavLink>
            </li>
          </ul>
          <button className="p-2 rounded-md" onClick={toggleTheme}>
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
