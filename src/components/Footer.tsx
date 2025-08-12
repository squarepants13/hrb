import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold">BEING HR</span>
            </div>
            <p className="text-gray-300 text-sm">
              Empowering HR Professionals Across India with over 60,000 members from IT, Media, Manufacturing, and Startups.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-gold">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/events" className="text-gray-300 hover:text-brand-teal transition-colors">
                Events
              </Link>
              <Link to="/blogs" className="text-gray-300 hover:text-brand-teal transition-colors">
                Blogs
              </Link>
              <Link to="/gallery" className="text-gray-300 hover:text-brand-teal transition-colors">
                Gallery
              </Link>
              <Link to="/about" className="text-gray-300 hover:text-brand-teal transition-colors">
                About Us
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-gold">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-brand-teal" />
                <span className="text-gray-300 text-sm">shyam@beinghr.online</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-brand-teal" />
                <span className="text-gray-300 text-sm">+91 88504 87716</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-brand-teal mt-0.5" />
                <span className="text-gray-300 text-sm">
                  103, Shourie Complex, JP Rd,<br />
                  Andheri West, Mumbai 400058
                </span>
              </div>
            </div>
          </div>

          {/* Specialized Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-brand-gold">Specialized Contact</h3>
            <div className="space-y-3">
              <div>
                <p className="text-brand-teal text-sm font-medium">Membership</p>
                <p className="text-gray-300 text-sm">membership@beinghr.com</p>
              </div>
              <div>
                <p className="text-brand-teal text-sm font-medium">Events</p>
                <p className="text-gray-300 text-sm">events@beinghr.com</p>
              </div>
              <div>
                <p className="text-brand-teal text-sm font-medium">Partnerships</p>
                <p className="text-gray-300 text-sm">partners@beinghr.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 BEING HR. All rights reserved. Empowering HR professionals across India.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;