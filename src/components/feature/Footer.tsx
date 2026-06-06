const footerLinks = {
  Services: [
    'Commercial Roofing',
    'Residential Roofing',
    'Strata Roofing',
    'Torch-On Roofing',
    'Waterproofing',
    'Repair & Maintenance',
  ],
  Company: [
    'About Citadel',
    'Our Team',
    'Portfolio',
    'Testimonials',
    'Certifications',
    'Careers',
    'Golf Tournament',
  ],
  'Service Areas': [
    'Vancouver',
    'Burnaby',
    'Surrey',
    'North Vancouver',
    'Richmond',
    'Coquitlam',
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNav = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '/' + href;
      }
    } else {
      window.location.href = href;
    }
  };

  const getLinkHref = (link: string) => {
    switch (link) {
      // Services
      case 'Commercial Roofing':
      case 'Residential Roofing':
      case 'Strata Roofing':
      case 'Torch-On Roofing':
      case 'Waterproofing':
      case 'Repair & Maintenance':
        return '#services';

      // Company
      case 'About Citadel':
      case 'Our Team':
      case 'Certifications':
        return '#about';
      case 'Portfolio':
        return '#portfolio';
      case 'Testimonials':
        return '#testimonials';
      case 'Careers':
        return '#contact';
      case 'Golf Tournament':
        return '/citadel-charity-golf-tournament-2026';

      // Service Areas
      case 'Vancouver':
      case 'Burnaby':
      case 'Surrey':
      case 'North Vancouver':
      case 'Richmond':
      case 'Coquitlam':
        return '#service-area';

      default:
        return '#';
    }
  };

  return (
    <footer className="bg-background-100 border-t border-background-200">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <button
              onClick={() => handleNav('#hero')}
              className="flex items-center gap-3 mb-5"
            >
              <div className="w-11 h-11 flex items-center justify-center bg-primary-500 rounded-xl">
                <i className="ri-building-2-fill text-white text-xl"></i>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading font-bold text-lg tracking-wide text-foreground-950">CITADEL</span>
                <span className="font-label text-xs tracking-[0.2em] uppercase text-foreground-500">Roof & Building Maintenance</span>
              </div>
            </button>
            <p className="font-body text-sm text-foreground-600 leading-relaxed mb-6 max-w-sm">
              Vancouver&apos;s trusted roofing contractor since 1998. Delivering premium commercial and residential roofing solutions with integrity and craftsmanship throughout the Lower Mainland.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-3 mb-6">
              <a href="tel:+16047228811" className="flex items-center gap-3 group">
                <div className="w-8 h-8 flex items-center justify-center bg-primary-100 rounded-lg">
                  <i className="ri-phone-fill text-primary-600 text-sm"></i>
                </div>
                <span className="font-body text-sm text-foreground-700 group-hover:text-primary-600 transition-colors duration-300">604-722-8811</span>
              </a>
              <a href="mailto:info@citadelroofing.ca" className="flex items-center gap-3 group">
                <div className="w-8 h-8 flex items-center justify-center bg-primary-100 rounded-lg">
                  <i className="ri-mail-fill text-primary-600 text-sm"></i>
                </div>
                <span className="font-body text-sm text-foreground-700 group-hover:text-primary-600 transition-colors duration-300">info@citadelroofing.ca</span>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 flex items-center justify-center bg-primary-100 rounded-lg flex-shrink-0">
                  <i className="ri-map-pin-fill text-primary-600 text-sm"></i>
                </div>
                <span className="font-body text-sm text-foreground-600">Greater Vancouver, BC &amp; Lower Mainland</span>
              </div>
              <div className="flex items-start gap-3 mt-1">
                <div className="w-8 h-8 flex items-center justify-center bg-primary-100 rounded-lg flex-shrink-0">
                  <i className="ri-time-fill text-primary-600 text-sm"></i>
                </div>
                <div className="flex flex-col font-body text-sm text-foreground-600">
                  <span className="font-label text-xs font-semibold text-foreground-950 uppercase tracking-wider mb-0.5">Business Hours</span>
                  <span>Mon - Fri: 8:00 am - 4:00 pm</span>
                  <span>Sat - Sun: Closed</span>
                  <span className="text-xs text-primary-600 font-semibold mt-1">*We have 24/7 Emergency Service</span>
                </div>
              </div>
            </div>

            {/* Trust Badges & Logos */}
            <div className="flex items-center gap-4 mb-6">
              {/* BBB Accredited Business Logo */}
              <div className="border border-foreground-200 rounded p-1 bg-black flex-shrink-0" title="BBB Accredited Business">
                <svg width="95" height="30" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="120" height="40" rx="4" fill="black"/>
                  <text x="10" y="28" font-family="Arial, sans-serif" font-weight="900" font-size="22" fill="white">BBB</text>
                  <line x1="56" y1="5" x2="56" y2="35" stroke="white" stroke-width="1.5"/>
                  <text x="64" y="18" font-family="Arial, sans-serif" font-weight="bold" font-size="8" fill="white">ACCREDITED</text>
                  <text x="64" y="28" font-family="Arial, sans-serif" font-weight="bold" font-size="8" fill="white">BUSINESS</text>
                </svg>
              </div>
              
              {/* RenovationFind Certified Logo */}
              <div className="border border-foreground-200 rounded p-1 bg-slate-900 flex-shrink-0" title="RenovationFind Certified">
                <svg width="125" height="30" viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="150" height="40" rx="4" fill="#0f172a"/>
                  <circle cx="22" cy="20" r="7" stroke="#fbbf24" stroke-width="2"/>
                  <line x1="27" y1="25" x2="33" y2="31" stroke="#fbbf24" stroke-width="2.5"/>
                  <path d="M19 22 L23 18 L27 22 Z" fill="#fbbf24"/>
                  <text x="42" y="18" font-family="Arial, sans-serif" font-weight="bold" font-size="10" fill="white">RenovationFind</text>
                  <text x="42" y="29" font-family="Arial, sans-serif" font-weight="bold" font-size="9" fill="#fbbf24">CERTIFIED</text>
                </svg>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: 'ri-facebook-fill', href: '#' },
                { icon: 'ri-instagram-line', href: '#' },
                { icon: 'ri-linkedin-fill', href: '#' },
                { icon: 'ri-youtube-fill', href: '#' },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  className="w-9 h-9 flex items-center justify-center bg-background-200 hover:bg-primary-500 text-foreground-600 hover:text-white rounded-lg transition-all duration-300"
                >
                  <i className={`${s.icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-label text-xs font-bold tracking-[0.2em] uppercase text-foreground-950 mb-5">
                {section}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleNav(getLinkHref(link))}
                      className="font-body text-sm text-foreground-600 hover:text-primary-500 transition-colors duration-300 text-left whitespace-nowrap"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency bar */}
      <div className="bg-primary-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <i className="ri-alarm-warning-fill text-white animate-pulse text-lg"></i>
            <p className="font-label text-sm font-semibold text-white">24/7 Emergency Roofing Service Available</p>
          </div>
          <a
            href="tel:+16047228811"
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-label text-sm font-bold px-6 py-2 rounded-full transition-all duration-300 whitespace-nowrap"
          >
            <i className="ri-phone-fill"></i>
            <span>Call Now: 604-722-8811</span>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-background-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-foreground-500">
            &copy; {currentYear} Citadel Roof &amp; Building Maintenance Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((item, i, arr) => (
              <span key={item} className="flex items-center gap-4">
                <button className="font-body text-xs text-foreground-500 hover:text-primary-500 transition-colors duration-300 whitespace-nowrap">
                  {item}
                </button>
                {i < arr.length - 1 && <span className="text-foreground-300">|</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}