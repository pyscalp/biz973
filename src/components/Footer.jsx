import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { navLinks, contactInfo } from '../utils/constants';

/**
 * Footer component for displaying copyright, quick links, and contact information.
 * @returns {JSX.Element} The Footer component.
 */
function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-10 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="flex items-center text-2xl font-bold text-primary mb-4">
            <Heart className="mr-2" />
            Jatuh Cinta
          </Link>
          <p className="text-gray-400 text-sm">
            Menebarkan cinta dan ajaran Nabi Muhammad SAW.
          </p>
          <p className="text-gray-400 text-sm mt-2">&copy; {new Date().getFullYear()} Jatuh Cinta. All rights reserved.</p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-primary">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className="text-gray-400 hover:text-white transition-colors duration-300">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-primary">Contact Us</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-center justify-center md:justify-start">
              <MapPin size={18} className="mr-2 text-primary" />
              {contactInfo.address}
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <Phone size={18} className="mr-2 text-primary" />
              {contactInfo.phone}
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <Mail size={18} className="mr-2 text-primary" />
              {contactInfo.email}
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;