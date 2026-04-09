import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import logo from "../assets/printage-logo.png";
import { useDarkMode } from "../context/DarkMode";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useDarkMode();

  return (
    <nav className="fixed top-0 w-full z-50">
      <div className="h-0.75 w-full bg-primary" />
      <div className="bg-surface/95 backdrop-blur-xl shadow-ambient">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-8 h-18">
          <Link to="/" onClick={() => setOpen(false)} className="flex items-center">
            <img src={logo} alt="Printage Logo" className="h-14" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `relative font-headline uppercase tracking-[0.15em] text-xs font-bold transition-colors duration-200 ${
                    isActive ? "text-primary" : "text-on-surface/70 hover:text-on-surface"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="w-9 h-9 flex items-center justify-center border border-on-surface/15 hover:border-primary text-on-surface/40 hover:text-primary transition-all duration-200"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              to="/contact"
              className="hidden md:block bg-primary hover:bg-primary-container text-on-primary px-6 py-2.5 font-headline font-bold uppercase tracking-[0.15em] text-xs transition-colors duration-200"
            >
              Get a Quote
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden w-10 h-10 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-surface border-t border-on-surface/8 shadow-ambient">
          <div className="flex flex-col px-8 py-6 gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className="font-headline font-bold uppercase tracking-[0.15em] text-sm text-on-surface/70 hover:text-primary py-3 border-b border-on-surface/8 last:border-0 transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 bg-primary text-on-primary py-3 font-headline font-bold uppercase tracking-[0.15em] text-xs text-center hover:bg-primary-container transition-colors duration-200"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
