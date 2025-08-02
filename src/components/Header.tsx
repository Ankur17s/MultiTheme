import React, { useState } from "react";
import { Link } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { setTheme } from "../redux/themeSlice";
import { themes } from "../utils/constants";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const selectedTheme = useSelector(
    (state: RootState) => state.theme.currentTheme
  );

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setTheme(e.target.value as any));
  };

  return (
    <header>
      <nav
        className={`shadow-md border-gray-200 px-4 lg:px-6 py-2.5  ${
          selectedTheme === "Theme 2" ? "bg-gray-700" : ""
        }`}
      >
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
          <div className="flex items-center">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStLPRMfClX1SCPa4NilHpPp8l_ABE64TGnFw&s"
              className="mr-3 h-6 sm:h-9"
              alt="Flowbite Logo"
            />
            <span
              className={`self-center text-xl font-semibold whitespace-nowrap dark:text-white ${
                selectedTheme === "Theme 2" ? "text-white" : ""
              }`}
            >
              {selectedTheme}
            </span>
          </div>

          <div className="flex items-center lg:order-2">
            <select
              value={selectedTheme}
              onChange={handleThemeChange}
              className={`border border-gray-300 rounded-lg text-sm px-4 py-2 mr-2 focus:outline-none focus:ring-2 focus:ring-gray-300  ${
                selectedTheme === "Theme 2" && "bg-gray-700 text-white"
              }`}
            >
              {themes.map((theme) => (
                <option key={theme} value={theme}>
                  {theme}
                </option>
              ))}
            </select>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
              className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              aria-controls="mobile-menu-2"
              aria-expanded={menuOpen}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`w-6 h-6 ${menuOpen ? "hidden" : "block"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <svg
                className={`w-6 h-6 ${menuOpen ? "block" : "hidden"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          <div
            className={`${
              menuOpen ? "flex" : "hidden"
            } justify-between items-center w-full lg:flex lg:w-auto lg:order-1`}
            id="mobile-menu-2"
          >
            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
              {["Home", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : item.toLowerCase()}
                    className={`block py-2 pr-4 pl-3 ${"text-gray-700 border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700"} ${
                      selectedTheme === "Theme 2" && "text-white"
                    }`}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
