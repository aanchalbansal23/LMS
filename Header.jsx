import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MdNightsStay, MdWbSunny } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync login status from localStorage
  useEffect(() => {
    const checkLoginStatus = () => {
      const token = localStorage.getItem("token");
      const storedLogin = localStorage.getItem("isLoggedIn") === "true";
      setIsLoggedIn(!!token || storedLogin);
    };

    checkLoginStatus();
    window.addEventListener("storage", checkLoginStatus);
    return () => {
      window.removeEventListener("storage", checkLoginStatus);
    };
  }, []);

  // Detect outside click for dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark = savedTheme === "dark" || savedTheme === null;
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", newMode);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.setItem("isLoggedIn", "false");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <header
      className={`fixed top-0 w-10/12 left-1/2 transform -translate-x-1/2 rounded-3xl z-50 font-['Inter'] transition-all duration-300 mt-2 shadow-lg
        ${isScrolled ? "bg-white/70 dark:bg-zinc-900/80 backdrop-blur-md" : "bg-white dark:bg-zinc-900"}`}
    >
      <div className="container mx-auto flex justify-between items-center px-6 py-4 text-sm">
        <motion.h1
          className="text-2xl font-bold text-amber-400"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
        >
          E-Learning
        </motion.h1>

        <nav className="text-base font-semibold">
          <ul className="flex space-x-6 text-gray-800 dark:text-gray-200">
            <li>
              <Link to="/" className="hover:text-amber-400 transition-all">
                Home
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-amber-400 transition-all">
                Courses
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-amber-400 transition-all">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center space-x-4 relative" ref={dropdownRef}>
          <div
            className="w-10 h-10 rounded-full border-2 border-yellow-400 cursor-pointer overflow-hidden"
            onClick={() => setDropdownOpen(!isDropdownOpen)}
          >
            <img
              src="/wallpaperflare.com_wallpaper.jpg"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>

          {isDropdownOpen && (
            <motion.div
              className="absolute top-14 right-0 w-44 py-2 bg-white dark:bg-zinc-800 text-black dark:text-white rounded-lg shadow-xl z-20"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <ul>
                <Link to="/profile">
                  <li className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer">
                    Profile
                  </li>
                </Link>
                <Link to="/My-learning">
                  <li className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer">
                    My Learning
                  </li>
                </Link>
                <li className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer">
                  Settings
                </li>
                <hr className="my-1 border-gray-300 dark:border-gray-600" />
                <li
                  onClick={() => {
                    if (isLoggedIn) {
                      handleLogout();
                    } else {
                      navigate("/login");
                    }
                  }}
                  className="px-4 py-2 text-red-500 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer"
                >
                  {isLoggedIn ? "Logout" : "Sign In"}
                </li>
              </ul>
            </motion.div>
          )}

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-yellow-400 text-white hover:bg-yellow-500 dark:bg-gray-800 dark:text-yellow-300"
            title="Toggle Theme"
          >
            {darkMode ? <MdWbSunny size={20} /> : <MdNightsStay size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
