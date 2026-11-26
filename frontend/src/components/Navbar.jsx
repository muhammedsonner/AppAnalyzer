import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50">
      {/* TOP GRADIENT */}
      <div className="absolute inset-x-0 top-0 h-30 z-0 bg-linear-to-b from-black/55 via-black/20 to-transparent pointer-events-none" />

      {/* NAVBAR */}
      <div className="relative z-10 grid grid-cols-3 items-center px-4 py-8">
        {/* LOGO */}
        <div className="w-full min-w-0 justify-self-start truncate">
          <NavLink to="/">MUHTEŞEM BİR LOGO</NavLink>
        </div>

        {/* LINKS NAVBAR */}
        <div className="flex flex-1 items-center justify-self-center">
          <nav className="text-white font-bold">
            <ul className="flex gap-x-4">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `px-4 py-2 block rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-white text-black"
                        : "bg-transparent text-white hover:bg-white/10"
                    }`
                  }
                >
                  Ana Sayfa
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/applications"
                  className={({ isActive }) =>
                    `px-4 py-2 block rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-white text-black"
                        : "bg-transparent text-white hover:bg-white/10"
                    }`
                  }
                >
                  Uygulamalar
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `px-4 py-2 block rounded-full transition-colors duration-200 ${
                      isActive
                        ? "bg-white text-black"
                        : "bg-transparent text-white hover:bg-white/10"
                    }`
                  }
                >
                  Hakkında
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>

        {/* LOGIN, THEME, LANGUAGE BUTTON */}
        <div className="min-w-0 justify-self-end">c</div>
      </div>
    </div>
  );
};

export default Navbar;
