import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/blog', label: 'Blog' },
];

export default function PublicNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/90 backdrop-blur-md border-b border-red-600/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center group-hover:glow-red transition-all">
            <Shield className="w-6 h-6 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl text-white tracking-wide">
            Shantanu<span className="text-red-500">Bhora</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium tracking-wide transition-colors relative ${
                (link.to === '/blog' ? location.pathname.startsWith('/blog') : location.pathname === link.to)
                  ? 'text-red-500'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {link.label}
              {(link.to === '/blog' ? location.pathname.startsWith('/blog') : location.pathname === link.to) && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-500 rounded-full" />
              )}
            </Link>
          ))}
          <Link
            to="/admin"
            className="btn-primary px-5 py-2 rounded-lg text-sm"
          >
            Admin Panel
          </Link>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black/95 border-t border-red-600/20 animate-fade-in">
          <div className="flex flex-col px-6 py-4 gap-4">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium ${
                  (link.to === '/blog' ? location.pathname.startsWith('/blog') : location.pathname === link.to) ? 'text-red-500' : 'text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/admin" className="btn-primary px-5 py-2 rounded-lg text-sm text-center">
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
