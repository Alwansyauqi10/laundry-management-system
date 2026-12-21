import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#102B55] text-white">
      <div className="mx-auto grid w-full grid-cols-1 gap-10 px-6 py-12 md:container md:grid-cols-3 md:gap-12 md:px-8 md:py-14">
        {/* Brand Information */}
        <div>
          <Link to="/" className="mb-4 inline-block">
            <img
              src="/laundrix.png"
              alt="Laundrix"
              className="h-12 w-auto object-contain md:h-14"
            />
          </Link>

          <p className="max-w-sm text-sm leading-7 text-blue-100/70">
            Making laundry easier through convenient pickup, professional
            cleaning, and reliable delivery. Let Laundrix take care of your
            laundry needs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-base font-bold md:mb-5 md:text-lg">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-sm text-blue-100/70">
            <Link to="/" className="hover:text-white">
              Home
            </Link>

            <Link to="/services" className="hover:text-white">
              Our Services
            </Link>

            <Link to="/how-it-works" className="hover:text-white">
              How It Works
            </Link>

            <Link to="/reviews" className="hover:text-white">
              Our Reviews
            </Link>

            <Link to="/faq" className="hover:text-white">
              FAQ
            </Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 text-base font-bold md:mb-5 md:text-lg">
            Get in Touch
          </h3>

          <div className="flex flex-col gap-4 text-sm text-blue-100/70">
            <div className="flex items-center gap-3">
              <Mail size={18} className="shrink-0" />
              <span>support@laundrix.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="shrink-0" />
              <span>+62 812 3456 7890</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} className="shrink-0" />
              <span>Indonesia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full flex-col items-center gap-3 px-6 py-6 text-center md:container md:flex-row md:justify-between md:px-8 md:text-left">
          <p className="text-xs text-blue-100/50">
            © {new Date().getFullYear()} Laundrix. All rights reserved.
          </p>

          <p className="text-xs text-blue-100/50">Laundry Made Easy.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
