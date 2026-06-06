import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/' + href;
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-scrolled' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <button
          onClick={() => handleNav('#hero')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-500 group-hover:bg-primary-600 transition-colors duration-300">
            <i className="ri-building-2-fill text-white text-xl"></i>
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={`font-heading font-bold text-lg tracking-wide transition-colors duration-300 ${
                scrolled ? 'text-foreground-950' : 'text-white'
              }`}
            >
              CITADEL
            </span>
            <span
              className={`font-label text-xs tracking-[0.2em] uppercase transition-colors duration-300 ${
                scrolled ? 'text-foreground-600' : 'text-white/70'
              }`}
            >
              Roofing
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className={`font-label text-sm font-medium tracking-wide transition-colors duration-300 hover:text-accent-500 whitespace-nowrap ${
                  scrolled ? 'text-foreground-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+16047228811" className="flex items-center gap-2 group whitespace-nowrap">
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-accent-500/20 group-hover:bg-accent-500/30 transition-colors duration-300">
              <i className="ri-phone-fill text-accent-500 text-sm"></i>
            </div>
            <span className={`font-label text-sm font-semibold transition-colors duration-300 ${scrolled ? 'text-foreground-900' : 'text-white'}`}>
              604-722-8811
            </span>
          </a>
          <button
            onClick={() => handleNav('#contact')}
            className="bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap"
          >
            Free Estimate
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`text-2xl transition-colors duration-300 ${scrolled ? 'text-foreground-900' : 'text-white'} ${menuOpen ? 'ri-close-line' : 'ri-menu-3-line'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        } bg-background-50/98 backdrop-blur-xl`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-left font-label text-base font-medium text-foreground-700 hover:text-primary-500 transition-colors duration-300 py-2 border-b border-background-200 whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#contact')}
            className="mt-2 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-semibold px-5 py-3 rounded-full transition-all duration-300 whitespace-nowrap"
          >
            Get Free Estimate
          </button>
        </div>
      </div>
    </nav>
  );
}