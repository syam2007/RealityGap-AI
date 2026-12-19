
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShieldCheck, Menu, X, ArrowRight } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" },
    { name: "Features", path: "/#features" },
    { name: "Projects", path: "/projects" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-blue-400/10 bg-[#07152d]/95 text-white shadow-lg shadow-black/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl border border-cyan-400/20 bg-blue-500/15 p-2 text-cyan-300">
            <ShieldCheck size={30} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              RealityGap <span className="text-cyan-300">AI</span>
            </h1>
            <p className="text-[9px] font-bold tracking-[0.2em] text-slate-400">
              PUBLIC ACCOUNTABILITY
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="text-sm font-semibold text-slate-300 transition hover:text-cyan-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* ACTION BUTTON */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold transition hover:bg-blue-500"
          >
            Explore Platform
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#091a35] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-slate-300 hover:text-cyan-300"
              >
                {link.name}
              </a>
            ))}

            <Link
              to="/projects"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-blue-600 px-5 py-3 text-center font-bold"
            >
              Explore Platform
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
