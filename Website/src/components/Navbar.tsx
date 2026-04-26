import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-secondary/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Mobile menu button */}
          <div className="flex-1 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="text-primary hover:text-accent transition-colors"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 md:flex-none text-center md:text-left">
            <Link to="/" className="text-3xl font-serif font-bold tracking-tight text-primary">
              ALYOR
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-1 justify-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-[11px] tracking-[0.2em] uppercase font-medium transition-colors hover:text-accent relative ${
                    isActive ? 'text-accent' : 'text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute -bottom-2 left-0 right-0 h-0.5 bg-accent"
                        initial={false}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex-1 flex justify-end space-x-5 items-center">
            <button className="text-primary hover:text-accent transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="text-primary hover:text-accent transition-colors hidden sm:block" aria-label="Account">
              <User size={20} />
            </button>
            <button className="text-primary hover:text-accent transition-colors relative" aria-label="Cart">
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-accent text-[10px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-primary/40 z-50 md:hidden backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-secondary z-50 md:hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 flex justify-between items-center border-b border-primary/10">
                <span className="text-2xl font-serif font-bold tracking-tight text-primary">ALYOR</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-primary hover:text-accent transition-colors p-2"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 px-6 py-8 flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `text-lg uppercase tracking-wider font-medium transition-colors ${
                        isActive ? 'text-accent' : 'text-primary'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
              <div className="p-6 border-t border-primary/10 bg-blush/30">
                <div className="flex items-center space-x-4 mb-4">
                  <User size={20} />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-primary/60">My Account</span>
                </div>
                <div className="text-xs text-primary/60">
                  <p>support@alyor.com</p>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
