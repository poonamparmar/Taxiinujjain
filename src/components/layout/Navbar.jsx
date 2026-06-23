import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiPhone, FiMessageCircle } from 'react-icons/fi';
import Button from '../ui/Button';

/**
 * Sticky Glassmorphic Navbar with Responsive Mobile Navigation.
 * 
 * LEARNING TIP (Hooks used here):
 * 1. useState: Stores UI states (e.g. mobile menu open/closed, scrolled state, active dropdowns).
 * 2. useEffect: Triggers side-effects (like listening to window scroll events).
 * 3. useLocation: React Router hook that gives us the current pathname. We use it 
 *    to highlight the active nav item and automatically close the mobile menu on page change.
 */
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Automatically close mobile menu on page transition
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveMobileDropdown(null);
    // Smooth scroll to top on route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { 
      name: 'Our Taxis', 
      path: '/taxis',
      dropdown: [
        { name: 'Maruti Dzire (Economy)', path: '/taxis#dzire' },
        { name: 'Maruti Ertiga (Standard)', path: '/taxis#ertiga' },
        { name: 'Toyota Innova Crysta (Business)', path: '/taxis#innova_crysta' },
        { name: 'Toyota Innova Hycross (Premium)', path: '/taxis#innova_hycross' },
        { name: 'Tempo Travellers (Groups)', path: '/taxis#14_seater' }
      ]
    },
    { 
      name: 'Our Tours', 
      path: '/tours',
      dropdown: [
        { name: 'Ujjain Darshan (Local)', path: '/tours/city-tour-ujjain-darshan' },
        { name: 'Omkareshwar Yatra', path: '/tours/omkareshwar-tour' },
        { name: 'Maa Baglamukhi Temple', path: '/tours/baglamukhi-temple' },
        { name: 'Indore City Tour', path: '/tours/indore-city-tour' },
        { name: 'Maheshwar & Mandu Tour', path: '/tours/maheshwar-tour' },
        { name: 'View All Tour Packages', path: '/tours' }
      ]
    },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (link) => {
    // Extract hash from the path string if not explicitly defined on the object
    const hash = link.hash || (link.path && link.path.includes('#') ? '#' + link.path.split('#')[1] : null);
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    }
  };

  const toggleMobileDropdown = (name) => {
    if (activeMobileDropdown === name) {
      setActiveMobileDropdown(null);
    } else {
      setActiveMobileDropdown(name);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-[1000] border-b border-[rgba(255,184,0,0.18)] backdrop-blur-md transition-all duration-400 ${
      isScrolled ? 'bg-bg-primary shadow-royal py-3' : 'bg-bg-primary/82 py-5'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 font-heading font-bold text-2xl text-gold-gradient">
          <img 
            src="/Images/logo.webp" 
            alt="Taxi In Ujjain Logo" 
            width="57"
            height="44"
            className="h-11 w-auto drop-shadow-[0_0_8px_rgba(255,184,0,0.2)]"
          />
          <span>Taxi In Ujjain</span>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <ul className="hidden lg:flex items-center gap-9">
          {navLinks.map((link, idx) => (
            <li key={idx} className="relative group py-2">
              {link.dropdown ? (
                <>
                  <button
                    className={`relative font-medium text-[0.95rem] tracking-wider py-1 transition-all duration-300 hover:text-accent-gold flex items-center gap-1 cursor-pointer ${
                      location.pathname.startsWith(link.path) ? 'text-accent-gold' : 'text-text-muted'
                    }`}
                  >
                    {link.name}
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:rotate-180"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute left-0 top-full pt-2 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50 min-w-[240px]">
                    <ul className="bg-bg-secondary border border-[rgba(212,175,55,0.2)] rounded-2xl shadow-royal p-2.5 space-y-1 backdrop-blur-lg">
                      {link.dropdown.map((subItem, sIdx) => (
                        <li key={sIdx}>
                          <Link
                            to={subItem.path}
                            onClick={() => handleLinkClick(subItem)}
                            className="block px-4 py-2.5 text-[0.88rem] text-text-muted hover:text-accent-gold rounded-xl hover:bg-[rgba(212,175,55,0.08)] transition-all duration-200"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : (
                <Link 
                  to={link.path}
                  onClick={() => handleLinkClick(link)}
                  className={`relative font-medium text-[0.95rem] tracking-wider py-1 transition-all duration-300 hover:text-accent-gold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-gradient after:transition-all after:duration-300 hover:after:w-full ${
                    location.pathname === link.path && !link.hash ? 'text-accent-gold after:w-full' : 'text-text-muted'
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* RIGHT CTA BUTTONS (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="primary" href="tel:+919522205111" className="!py-2.5 !px-5 text-sm">
            <FiPhone /> Call Now
          </Button>
        </div>

        {/* MOBILE MENU TRIGGER */}
        <div className="flex lg:hidden items-center gap-4">
          <a href="tel:+919522205111" className="text-accent-gold p-2 border border-accent-gold rounded-full hover:bg-[rgba(255,184,0,0.08)]">
            <FiPhone size={18} />
          </a>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-accent-gold focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>

      </div>

      {/* MOBILE DRAWER */}
      <div className={`fixed top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-bg-primary/95 backdrop-blur-lg border-t border-[rgba(158,158,175,0.12)] transition-all duration-500 transform ${
        isMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      } lg:hidden z-[999]`}>
        <ul className="flex flex-col items-center justify-start h-full gap-5 p-6 overflow-y-auto text-center">
          {navLinks.map((link, idx) => (
            <li key={idx} className="w-full">
              {link.dropdown ? (
                <div className="w-full flex flex-col items-center">
                  <button 
                    onClick={() => toggleMobileDropdown(link.name)}
                    className={`text-xl font-medium tracking-widest transition-colors flex items-center gap-1.5 justify-center py-2 text-center w-full cursor-pointer ${
                      location.pathname.startsWith(link.path) ? 'text-accent-gold' : 'text-text-muted'
                    }`}
                  >
                    {link.name}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${activeMobileDropdown === link.name ? 'rotate-180' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                  
                  {/* Mobile Dropdown Sub-links */}
                  <div className={`transition-all duration-400 overflow-hidden w-full max-w-[260px] ${
                    activeMobileDropdown === link.name ? 'max-h-[350px] opacity-100 mt-2 border-l-2 border-accent-gold/40 pl-3' : 'max-h-0 opacity-0'
                  }`}>
                    <ul className="space-y-3.5 py-2 text-center">
                      {link.dropdown.map((subItem, sIdx) => (
                        <li key={sIdx}>
                          <Link
                            to={subItem.path}
                            onClick={() => {
                              handleLinkClick(subItem);
                              setIsMenuOpen(false);
                              setActiveMobileDropdown(null);
                            }}
                            className="block text-sm font-medium tracking-wide text-text-muted hover:text-accent-gold py-1"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link 
                  to={link.path}
                  onClick={() => {
                    handleLinkClick(link);
                    setIsMenuOpen(false);
                  }}
                  className={`text-xl font-medium tracking-widest transition-colors hover:text-accent-gold py-2 block ${
                    location.pathname === link.path && !link.hash ? 'text-accent-gold' : 'text-text-muted'
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
          <li className="w-full max-w-[280px] mt-4 mb-10">
            <Button variant="wa-ghost" href="https://wa.me/919826157552" className="w-full flex items-center justify-center gap-2">
              <FiMessageCircle /> Chat on WhatsApp
            </Button>
          </li>
        </ul>
      </div>

    </nav>
  );
};
export default Navbar;
