
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  ArrowUpRight,
  Mail,
  ArrowUp,
} from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-blue-400/10 bg-[#050e20] px-6 pt-16 text-white">

      <div className="mx-auto grid max-w-7xl gap-12 pb-12 md:grid-cols-3">

        {/* BRAND */}
        <div>
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/15 p-3 text-cyan-300">
              <ShieldCheck size={30} />
            </div>
            <h2 className="text-2xl font-extrabold">
              RealityGap <span className="text-cyan-300">AI</span>
            </h2>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
            Bridging the gap between public promises and reality through
            artificial intelligence, evidence analysis and transparency.
          </p>

          <p className="mt-5 text-xs font-bold tracking-[0.2em] text-cyan-400">
            BRIDGING PROMISES WITH REALITY
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>

          <div className="mt-6 flex flex-col gap-4 text-sm text-slate-400">
            <Link to="/" className="transition hover:text-cyan-300">
              Home
            </Link>
            <Link to="/projects" className="transition hover:text-cyan-300">
              Explore Projects
            </Link>
            <Link to="/#about" className="transition hover:text-cyan-300">
              About Us
            </Link>
            <Link to="/#features" className="transition hover:text-cyan-300">
              Features
            </Link>
            <Link to="/#how-it-works" className="transition hover:text-cyan-300">
              How It Works
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-bold">Connect With Us</h3>

          <p className="mt-6 text-sm leading-7 text-slate-400">
            Interested in public accountability and AI-powered verification?
            Explore the platform and follow our development.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://github.com/syam2007/RealityGap-AI"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <ArrowUpRight size={18} />
              GitHub
              <ArrowUpRight size={15} />
            </a>

            <a
              href="mailto:"
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Mail size={18} />
              Contact
            </a>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-xs text-slate-500 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} RealityGap AI. All rights reserved.
          </p>

          <p>Bridging the Gap Between Promises and Reality.</p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 font-semibold text-cyan-300 hover:text-white"
          >
            Back to Top <ArrowUp size={16} />
          </button>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
