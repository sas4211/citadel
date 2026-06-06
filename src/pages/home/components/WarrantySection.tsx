import { useEffect, useRef } from 'react';

const warranties = [
  {
    icon: 'ri-shield-fill',
    tier: 'Silver Pledge',
    years: '10',
    color: 'bg-background-200 border-background-300',
    textColor: 'text-foreground-950',
    subColor: 'text-foreground-600',
    features: ['10-year workmanship warranty', 'Annual inspection included', 'Priority repair response', 'Transferable to new owner'],
  },
  {
    icon: 'ri-shield-star-fill',
    tier: 'Golden Pledge',
    years: '20',
    color: 'bg-gradient-to-br from-accent-900 to-secondary-950 border-accent-700',
    textColor: 'text-white',
    subColor: 'text-white/60',
    featured: true,
    features: ['20-year workmanship warranty', 'Bi-annual inspections', '24/7 emergency priority', 'Fully transferable', 'Material warranty included'],
  },
  {
    icon: 'ri-shield-star-line',
    tier: 'Supreme Flat Roof',
    years: '25',
    color: 'bg-background-200 border-background-300',
    textColor: 'text-foreground-950',
    subColor: 'text-foreground-600',
    features: ['25-year system warranty', 'Manufacturer backing', 'Annual roof health report', 'Transferable coverage', 'Emergency response < 4hr'],
  },
];

export default function WarrantySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
              Our Promise
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight">
            Unmatched Warranty
            <br />
            <span className="text-primary-500">Protection</span>
          </h2>
          <p className="font-body text-base text-foreground-600 max-w-xl mx-auto mt-6 leading-relaxed">
            Every Citadel installation comes backed by our industry-leading warranty program, giving you total peace of mind for decades to come.
          </p>
        </div>

        {/* Warranty Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {warranties.map((w, idx) => (
            <div
              key={w.tier}
              className={`reveal card-radiant relative rounded-2xl border p-8 flex flex-col ${w.color} ${w.featured ? 'scale-105' : ''}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {w.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent-500 text-white font-label text-xs font-bold px-4 py-1.5 rounded-full whitespace-nowrap">
                  Most Comprehensive
                </div>
              )}
              <div className={`w-14 h-14 flex items-center justify-center rounded-2xl mb-6 ${w.featured ? 'bg-accent-500/20' : 'bg-background-300'}`}>
                <i className={`${w.icon} text-2xl ${w.featured ? 'text-accent-400' : 'text-foreground-600'}`}></i>
              </div>
              <p className={`font-heading text-7xl font-black leading-none mb-2 ${w.featured ? 'text-accent-400' : 'text-primary-500'}`}>
                {w.years}
                <span className="text-3xl">yr</span>
              </p>
              <h3 className={`font-heading text-xl font-bold mb-5 ${w.textColor}`}>{w.tier}</h3>
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {w.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className={`ri-check-line text-sm ${w.featured ? 'text-accent-400' : 'text-primary-500'}`}></i>
                    </div>
                    <span className={`font-body text-sm leading-relaxed ${w.subColor}`}>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-3 rounded-full font-label text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  w.featured
                    ? 'bg-accent-500 hover:bg-accent-600 text-white'
                    : 'bg-foreground-950 hover:bg-foreground-800 text-white'
                }`}
              >
                Get a Quote
              </button>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="reveal bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-heading text-3xl md:text-4xl font-black text-white mb-4">
                Why Choose Citadel?
              </h3>
              <p className="font-body text-base text-white/70 leading-relaxed">
                With over 25 years in the industry, Citadel has built a reputation for delivering exceptional roofing solutions backed by unwavering integrity and a deep commitment to customer satisfaction.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'ri-award-line', label: 'GAF Master Elite' },
                { icon: 'ri-team-line', label: '150+ Professionals' },
                { icon: 'ri-map-pin-line', label: 'Lower Mainland Wide' },
                { icon: 'ri-verified-badge-fill', label: 'Fully Licensed &amp; Insured' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 bg-white/10 rounded-xl p-4 border border-white/15">
                  <div className="w-9 h-9 flex items-center justify-center flex-shrink-0">
                    <i className={`${item.icon} text-white/80 text-xl`}></i>
                  </div>
                  <span className="font-label text-xs font-semibold text-white/80 leading-tight" dangerouslySetInnerHTML={{ __html: item.label }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}