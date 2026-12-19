
import { ShieldCheck, Mail } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-blue-950 text-white px-6 py-12">

      {/* Footer Main Content */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Branding */}
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={30} />
            <h2 className="text-xl font-bold">RealityGap AI</h2>
          </div>

          <p className="mt-4 text-blue-200">
            Bridging the Gap Between Promises and Reality.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>

          <ul className="space-y-3 text-blue-200">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <Link to="/#about" className="hover:text-white">About Us</Link>
            </li>
            <li>
              <Link to="/#features" className="hover:text-white">Features</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg mb-4">Contact</h3>

          <p className="text-blue-200 flex items-center gap-2">
            <Mail size={18} />
            Contact the RealityGap AI team
          </p>
        </div>

      </div>

      {/* Copyright */}
      <div className="w-full max-w-6xl mx-auto border-t border-blue-800 mt-10 pt-6 text-center text-blue-300">
        <p>© 2026 RealityGap AI. All rights reserved.</p>

        <p className="mt-2 text-sm">
          Built for transparency and public accountability.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
