import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ theme, setTheme }) => {
  return (
    <div className="sticky top-0 z-50 bg-transparent">
      {/* TOP GRADIENT */}
      <div className="absolute inset-x-0 top-0 h-30 z-0 via-black/20 bg-linear-to-b to-transparent pointer-events-none" />

      {/* NAVBAR */}
      <div className="relative z-10 grid grid-cols-3 items-center px-4 py-8">
        {/* LOGO */}
        <div className="w-full min-w-0 justify-self-start truncate">
          <NavLink to="/" className="hover:text-accent text-foreground">
            AppAnalyzer
          </NavLink>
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
                        ? "bg-accent-subtle text-accent"
                        : "bg-transparent text-foreground hover:bg-accent-subtle hover:text-accent"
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
                        ? "bg-accent-subtle text-accent"
                        : "bg-transparent text-foreground hover:bg-accent-subtle hover:text-accent"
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
                        ? "bg-accent-subtle text-accent"
                        : "bg-transparent text-foreground hover:bg-accent-subtle hover:text-accent"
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
        <div className="min-w-0 justify-self-end"></div>
      </div>
    </div>
  );
};

export default Navbar;
