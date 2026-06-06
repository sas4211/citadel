import { useEffect, useRef } from 'react';

const partners = [
  {
    name: 'GAF',
    subtitle: 'Master Elite',
    image: 'https://readdy.ai/api/search-image?query=Premium%20roofing%20certification%20badge%20logo%20style%2C%20GAF%20Master%20Elite%20branding%20emblem%2C%20dark%20crimson%20and%20gold%20metallic%20seal%20design%2C%20clean%20white%20background%2C%20professional%20corporate%20badge%20with%20laurel%20wreath%20elements%2C%20glossy%203D%20rendering%2C%20high-end%20product%20photography&width=320&height=200&seq=partner-gaf&orientation=landscape',
    tier: 'premier',
  },
  {
    name: 'CertainTeed',
    subtitle: 'SELECT ShingleMaster',
    image: 'https://readdy.ai/api/search-image?query=Professional%20roofing%20certification%20badge%20emblem%20design%2C%20CertainTeed%20SELECT%20ShingleMaster%20metallic%20seal%2C%20rich%20burgundy%20and%20charcoal%20gray%20corporate%20logo%20style%2C%20elegant%20shield%20shape%20with%20gold%20trim%2C%20clean%20white%20backdrop%2C%20premium%20product%20photography%20style&width=320&height=200&seq=partner-certainteed&orientation=landscape',
    tier: 'premier',
  },
  {
    name: 'Owens Corning',
    subtitle: 'Platinum Contractor',
    image: 'https://readdy.ai/api/search-image?query=Owens%20Corning%20platinum%20roofing%20contractor%20certification%20badge%20emblem%2C%20striking%20red%20and%20metallic%20silver%20corporate%20seal%20design%2C%20modern%20professional%20logo%20style%2C%20clean%20white%20background%2C%20premium%20glossy%20finish%20badge%20with%20geometric%20shield%20elements&width=320&height=200&seq=partner-owens&orientation=landscape',
    tier: 'premier',
  },
  {
    name: 'IKO',
    subtitle: 'Shield Pro Plus',
    image: 'https://readdy.ai/api/search-image?query=IKO%20Shield%20Pro%20Plus%20roofing%20certification%20emblem%20badge%20design%2C%20deep%20navy%20blue%20and%20metallic%20gold%20corporate%20seal%2C%20professional%20shield%20shaped%20logo%20badge%2C%20clean%20white%20backdrop%2C%20elegant%20premium%20finish%20with%20subtle%20gradients&width=320&height=200&seq=partner-iko&orientation=landscape',
    tier: 'elite',
  },
  {
    name: 'Firestone',
    subtitle: 'Licensed Applicator',
    image: 'https://readdy.ai/api/search-image?query=Firestone%20Building%20Products%20licensed%20applicator%20certification%20badge%20emblem%2C%20bold%20red%20and%20charcoal%20gray%20metallic%20corporate%20seal%20style%2C%20professional%20roofing%20badge%20design%2C%20clean%20white%20background%2C%20premium%20glossy%20finish%20with%20industrial%20elegance&width=320&height=200&seq=partner-firestone&orientation=landscape',
    tier: 'elite',
  },
  {
    name: 'Soprema',
    subtitle: 'Certified Installer',
    image: 'https://readdy.ai/api/search-image?query=Soprema%20certified%20roofing%20installer%20badge%20emblem%20design%2C%20elegant%20teal%20green%20and%20brushed%20gold%20metallic%20seal%20style%2C%20professional%20waterproofing%20certification%20badge%2C%20clean%20white%20background%2C%20premium%20corporate%20identity%20with%20subtle%20texture&width=320&height=200&seq=partner-soprema&orientation=landscape',
    tier: 'elite',
  },
  {
    name: 'Sika Sarnafil',
    subtitle: 'Authorized Applicator',
    image: 'https://readdy.ai/api/search-image?query=Sika%20Sarnafil%20authorized%20applicator%20certification%20badge%20emblem%2C%20sophisticated%20dark%20blue%20and%20silver%20metallic%20corporate%20seal%20design%2C%20professional%20waterproofing%20certification%20badge%2C%20clean%20white%20backdrop%2C%20premium%20glossy%20industrial%20finish&width=320&height=200&seq=partner-sika&orientation=landscape',
    tier: 'standard',
  },
  {
    name: 'RCABC',
    subtitle: 'Active Member',
    image: 'https://readdy.ai/api/search-image?query=RCABC%20Roofing%20Contractors%20Association%20of%20British%20Columbia%20membership%20badge%20emblem%2C%20professional%20blue%20and%20gold%20Canadian%20certification%20seal%20style%2C%20maple%20leaf%20elements%2C%20clean%20white%20background%2C%20official%20association%20badge%20design&width=320&height=200&seq=partner-rcabc&orientation=landscape',
    tier: 'standard',
  },
  {
    name: 'BBB',
    subtitle: 'A+ Accredited',
    image: 'https://readdy.ai/api/search-image?query=Better%20Business%20Bureau%20A%20plus%20accredited%20business%20certification%20badge%20emblem%2C%20professional%20blue%20and%20white%20metallic%20seal%20style%2C%20torch%20logo%20element%2C%20clean%20white%20background%2C%20official%20BBB%20corporate%20badge%20design&width=320&height=200&seq=partner-bbb&orientation=landscape',
    tier: 'standard',
  },
  {
    name: 'WCB',
    subtitle: 'Fully Insured',
    image: 'https://readdy.ai/api/search-image?query=WorkSafe%20BC%20workers%20compensation%20board%20insured%20certification%20badge%20emblem%2C%20professional%20blue%20and%20yellow%20safety%20certification%20seal%20style%2C%20British%20Columbia%20Canada%20official%20badge%2C%20clean%20white%20background%2C%20corporate%20safety%20certification&width=320&height=200&seq=partner-wcb&orientation=landscape',
    tier: 'standard',
  },
];

function PartnerCard({ partner }: { partner: typeof partners[0] }) {
  return (
    <div className={`flex-shrink-0 w-56 group cursor-pointer ${partner.tier === 'premier' ? 'scale-110' : ''}`}>
      <div className={`relative rounded-2xl overflow-hidden border transition-all duration-500 ${
        partner.tier === 'premier'
          ? 'border-accent-500/40 bg-gradient-to-b from-accent-500/8 to-background-50'
          : 'border-background-200 bg-background-50 hover:border-accent-500/30 hover:bg-accent-500/5'
      }`}>
        {/* Image */}
        <div className="relative w-full h-24 overflow-hidden bg-background-100">
          <img
            src={partner.image}
            alt={`${partner.name} Certification`}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          {partner.tier === 'premier' && (
            <div className="absolute top-2 right-2 bg-accent-500 text-white font-label text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
              PREMIER
            </div>
          )}
        </div>
        {/* Label */}
        <div className="p-3 text-center">
          <p className="font-heading text-base font-bold text-foreground-950 leading-tight">{partner.name}</p>
          <p className="font-body text-xs text-foreground-500 mt-0.5">{partner.subtitle}</p>
        </div>
      </div>
    </div>
  );
}

export default function PartnerLogosSection() {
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
    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Duplicate partners for seamless loop
  const doubled = [...partners, ...partners];

  return (
    <section ref={sectionRef} className="py-20 md:py-28 bg-background-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
        <div className="reveal flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
              Trusted Partners
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight">
            Backed by Industry
            <br />
            <span className="text-primary-500">Giants</span>
          </h2>
          <p className="font-body text-base text-foreground-600 max-w-xl mt-5 leading-relaxed">
            Our certifications and partnerships with North America&apos;s most respected roofing manufacturers mean your project benefits from the best materials and warranties available.
          </p>
        </div>
      </div>

      {/* Row 1 — forward scroll */}
      <div className="reveal marquee-container mb-6">
        <div className="inline-flex gap-5 animate-marquee">
          {doubled.map((partner, i) => (
            <PartnerCard key={`row1-${i}`} partner={partner} />
          ))}
        </div>
      </div>

      {/* Row 2 — reverse scroll for visual interest */}
      <div className="reveal marquee-container" style={{ transitionDelay: '200ms' }}>
        <div className="inline-flex gap-5 animate-marquee-reverse">
          {doubled.reverse().map((partner, i) => (
            <PartnerCard key={`row2-${i}`} partner={partner} />
          ))}
        </div>
      </div>

      {/* Trust bar */}
      <div className="reveal max-w-5xl mx-auto mt-16 px-4 md:px-8" style={{ transitionDelay: '400ms' }}>
        <div className="bg-gradient-to-r from-primary-500/5 via-accent-500/10 to-primary-500/5 border border-accent-500/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center bg-accent-500/15 rounded-full">
              <i className="ri-shield-check-fill text-accent-500 text-2xl"></i>
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-foreground-950">Certified &amp; Vetted</p>
              <p className="font-body text-sm text-foreground-500">Every Citadel roofer is background-checked, trained, and certified</p>
            </div>
          </div>
          <div className="hidden md:block w-px h-12 bg-background-300"></div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center bg-accent-500/15 rounded-full">
              <i className="ri-building-2-fill text-accent-500 text-2xl"></i>
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-foreground-950">10+ Manufacturer Partnerships</p>
              <p className="font-body text-sm text-foreground-500">Direct relationships mean better pricing and warranties for you</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}