import { useEffect, useRef } from 'react';

const services = [
  {
    icon: 'ri-building-2-line',
    title: 'Commercial Roofing',
    description: 'Complete roofing solutions for commercial properties, warehouses, and industrial facilities. TPO, EPDM, modified bitumen and more.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20commercial%20flat%20roofing%20installation%20on%20large%20industrial%20building%2C%20workers%20applying%20waterproof%20membrane%2C%20warm%20afternoon%20light%2C%20Vancouver%20cityscape%20background%2C%20dramatic%20wide%20angle%20shot%2C%20cinematic%20warm%20tones%2C%20clean%20minimal%20background&width=600&height=420&seq=svc-commercial&orientation=landscape',
    tag: 'Most Popular',
  },
  {
    icon: 'ri-home-5-line',
    title: 'Residential Roofing',
    description: 'Premium residential roof installations, replacements and repairs. Shingles, cedar shakes, metal roofing and tile systems.',
    image: 'https://readdy.ai/api/search-image?query=Beautiful%20residential%20home%20with%20brand%20new%20asphalt%20shingle%20roof%20installation%2C%20suburban%20Vancouver%20neighborhood%2C%20lush%20green%20trees%2C%20golden%20afternoon%20light%2C%20cinematic%20real%20estate%20photography%2C%20warm%20amber%20tones%2C%20clean%20bright%20composition&width=600&height=420&seq=svc-residential&orientation=landscape',
    tag: null,
  },
  {
    icon: 'ri-stack-line',
    title: 'Strata Roofing',
    description: 'Specialized strata and multi-family complex roofing. Full project management, minimal disruption and warranty-backed workmanship.',
    image: 'https://readdy.ai/api/search-image?query=Modern%20strata%20condominium%20complex%20with%20premium%20roofing%20work%20in%20progress%2C%20multiple%20residential%20buildings%2C%20professional%20roofing%20crew%2C%20Pacific%20Northwest%20setting%2C%20cinematic%20wide%20shot%2C%20warm%20dramatic%20lighting%2C%20copper%20and%20amber%20sky%20tones&width=600&height=420&seq=svc-strata&orientation=landscape',
    tag: null,
  },
  {
    icon: 'ri-fire-line',
    title: 'Torch-On Roofing',
    description: 'Expert torch-on modified bitumen applications for flat and low-slope roofs. Seamless, durable waterproofing built to last decades.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20torch-on%20roofing%20application%20with%20worker%20using%20propane%20torch%20on%20flat%20commercial%20roof%2C%20dramatic%20fire%20and%20light%20contrast%2C%20cinematic%20industrial%20photography%2C%20warm%20orange%20and%20red%20tones%2C%20epic%20dramatic%20close-up%20shot&width=600&height=420&seq=svc-torchon&orientation=landscape',
    tag: null,
  },
  {
    icon: 'ri-drop-line',
    title: 'Waterproofing',
    description: 'Advanced waterproofing systems for decks, parkades, planters and foundations. Liquid-applied, sheet membrane and injection systems.',
    image: 'https://readdy.ai/api/search-image?query=Professional%20waterproofing%20application%20on%20rooftop%20deck%20and%20building%20exterior%2C%20worker%20applying%20liquid%20membrane%2C%20modern%20urban%20building%2C%20Vancouver%20skyline%20background%2C%20cinematic%20golden%20hour%20photography%2C%20warm%20tones%2C%20wide%20angle&width=600&height=420&seq=svc-waterproofing&orientation=landscape',
    tag: null,
  },
  {
    icon: 'ri-tools-line',
    title: 'Repair &amp; Maintenance',
    description: 'Comprehensive roof repair and preventive maintenance programs. Emergency response available 24/7 to protect your investment.',
    image: 'https://readdy.ai/api/search-image?query=Skilled%20roofing%20technician%20performing%20precision%20repair%20work%20on%20damaged%20roof%2C%20close-up%20craftsmanship%20shot%2C%20professional%20tools%20and%20materials%2C%20warm%20daylight%2C%20cinematic%20documentary%20photography%20style%2C%20rich%20warm%20amber%20tones%2C%20detailed%20texture&width=600&height=420&seq=svc-repair&orientation=landscape',
    tag: null,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const reveals = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 bg-background-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="reveal">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider w-10"></div>
              <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
                What We Do
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight max-w-xl">
              Roofing Services
              <br />
              <span className="text-primary-500">Without Compromise</span>
            </h2>
          </div>
          <p className="reveal font-body text-base text-foreground-600 max-w-md leading-relaxed lg:text-right">
            From single-family homes to large commercial complexes, Citadel delivers world-class roofing craftsmanship backed by decades of expertise and industry-leading warranties.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className={`reveal card-radiant group relative rounded-2xl overflow-hidden bg-background-50 border border-background-200 ${
                idx === 0 ? 'lg:col-span-1' : ''
              }`}
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {/* Image */}
              <div className="img-zoom relative h-52 w-full">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/60 to-transparent"></div>
                {service.tag && (
                  <span className="absolute top-4 left-4 bg-accent-500 text-white font-label text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    {service.tag}
                  </span>
                )}
                <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/15 backdrop-blur-sm rounded-xl border border-white/20">
                  <i className={`${service.icon} text-white text-lg`}></i>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-foreground-950 mb-3">
                  <span dangerouslySetInnerHTML={{ __html: service.title }} />
                </h3>
                <p
                  className="font-body text-sm text-foreground-600 leading-relaxed mb-5"
                  dangerouslySetInnerHTML={{ __html: service.description }}
                />
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group/btn flex items-center gap-2 text-primary-500 hover:text-primary-600 font-label text-sm font-semibold transition-colors duration-300 whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <i className="ri-arrow-right-line group-hover/btn:translate-x-1 transition-transform duration-300"></i>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Emergency Banner */}
        <div className="reveal mt-12 bg-gradient-to-r from-primary-950 via-primary-900 to-primary-950 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 flex items-center justify-center bg-primary-500/20 rounded-2xl border border-primary-500/30 flex-shrink-0">
              <i className="ri-alarm-warning-fill text-primary-400 text-2xl animate-pulse"></i>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-white">24/7 Emergency Roof Repair</h3>
              <p className="font-body text-sm text-white/60 mt-1">Storm damage? Leak emergency? Our rapid response team is always ready.</p>
            </div>
          </div>
          <a
            href="tel:+16047228811"
            className="flex-shrink-0 flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-bold px-8 py-4 rounded-full transition-all duration-300 whitespace-nowrap"
          >
            <i className="ri-phone-fill"></i>
            <span>604-722-8811</span>
          </a>
        </div>
      </div>
    </section>
  );
}