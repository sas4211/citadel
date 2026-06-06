import { useEffect, useRef } from 'react';

const cities = [
  { name: 'Vancouver', region: 'City of Vancouver', icon: 'ri-building-fill' },
  { name: 'Burnaby', region: 'Metro Vancouver', icon: 'ri-building-2-fill' },
  { name: 'Surrey', region: 'Metro Vancouver', icon: 'ri-building-3-fill' },
  { name: 'Richmond', region: 'Metro Vancouver', icon: 'ri-plane-fill' },
  { name: 'North Vancouver', region: 'North Shore', icon: 'ri-landscape-fill' },
  { name: 'Coquitlam', region: 'Tri-Cities', icon: 'ri-building-4-fill' },
  { name: 'Langley', region: 'Fraser Valley', icon: 'ri-home-3-fill' },
  { name: 'Delta', region: 'Metro Vancouver', icon: 'ri-ship-fill' },
  { name: 'New Westminster', region: 'Metro Vancouver', icon: 'ri-train-fill' },
  { name: 'Abbotsford', region: 'Fraser Valley', icon: 'ri-store-2-fill' },
  { name: 'Maple Ridge', region: 'Fraser Valley', icon: 'ri-leaf-fill' },
  { name: 'White Rock', region: 'Metro Vancouver', icon: 'ri-anchor-fill' },
];

export default function ServiceAreaSection() {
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
    <section id="service-area" ref={sectionRef} className="py-24 md:py-32 bg-background-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="reveal flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
              Service Area
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight">
            Serving the Entire
            <br />
            <span className="text-primary-500">Lower Mainland</span>
          </h2>
          <p className="font-body text-base text-foreground-600 max-w-xl mt-6 leading-relaxed">
            From Vancouver to Abbotsford, North Shore to White Rock — our expert roofing crews are strategically positioned to respond anywhere in the Lower Mainland within hours.
          </p>
        </div>

        {/* Map + Cities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Map — takes 3 columns */}
          <div className="reveal-left lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden border border-background-200 h-[520px] md:h-[560px]">
              <iframe
                src="https://maps.google.com/maps?q=Lower+Mainland+BC&t=m&z=9&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Citadel Roofing Service Area — Lower Mainland BC"
                className="w-full h-full"
              ></iframe>
              {/* Subtle top gradient so it blends with the section */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background-50/20 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Cities list — takes 2 columns */}
          <div className="reveal-right lg:col-span-2 flex flex-col gap-4">
            <div className="bg-background-100 rounded-2xl border border-background-200 p-6">
              <h3 className="font-heading text-lg font-bold text-foreground-950 mb-6 flex items-center gap-2">
                <i className="ri-map-pin-fill text-primary-500"></i>
                Cities We Serve
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {cities.map((city, idx) => (
                  <div
                    key={city.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-background-50 border border-background-200/70 hover:border-primary-300 transition-all duration-300 cursor-default group"
                    style={{ transitionDelay: `${idx * 30}ms` }}
                  >
                    <div className="w-9 h-9 flex items-center justify-center bg-primary-100 rounded-lg group-hover:bg-primary-500 transition-colors duration-300 flex-shrink-0">
                      <i className={`${city.icon} text-sm text-primary-500 group-hover:text-white transition-colors duration-300`}></i>
                    </div>
                    <div>
                      <p className="font-label text-sm font-semibold text-foreground-950">{city.name}</p>
                      <p className="font-body text-xs text-foreground-500">{city.region}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stat card */}
            <div className="bg-gradient-to-br from-secondary-950 to-foreground-950 rounded-2xl border border-secondary-800 p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-accent-500/20 rounded-xl">
                  <i className="ri-timer-flash-fill text-accent-400 text-xl"></i>
                </div>
                <div>
                  <p className="font-heading text-2xl font-black text-white leading-none">&lt; 3hr</p>
                  <p className="font-body text-xs text-white/50">Average Response Time</p>
                </div>
              </div>
              <p className="font-body text-sm text-white/60 leading-relaxed">
                With crews stationed across the Lower Mainland, we guarantee rapid dispatch to any service call — because when your roof is compromised, every minute counts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}