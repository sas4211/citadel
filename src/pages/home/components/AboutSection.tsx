import { useEffect, useRef } from 'react';

const milestones = [
  { year: '1998', event: 'Citadel founded in Vancouver, BC' },
  { year: '2005', event: 'Expanded to full commercial roofing services' },
  { year: '2012', event: 'GAF Master Elite Certification achieved' },
  { year: '2018', event: 'Over 2,500 projects completed' },
  { year: '2024', event: 'Industry leader in sustainable roofing solutions' },
];

const values = [
  { icon: 'ri-award-fill', label: 'Craftsmanship', desc: 'Every project meets the highest standards of quality' },
  { icon: 'ri-shield-check-fill', label: 'Integrity', desc: 'Transparent pricing, honest assessments, no surprises' },
  { icon: 'ri-leaf-fill', label: 'Sustainability', desc: 'Eco-friendly materials and responsible practices' },
  { icon: 'ri-customer-service-2-fill', label: 'Service', desc: 'Dedicated support from first call to final inspection' },
];

export default function AboutSection() {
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
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, oklch(var(--secondary-950)) 0%, oklch(var(--secondary-900)) 50%, oklch(var(--foreground-950)) 100%)' }}
    >
      {/* Radiant glow blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-500/8 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-500/8 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Top label */}
        <div className="reveal flex items-center gap-3 mb-6">
          <div className="w-8 h-px bg-accent-500"></div>
          <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-400">
            Our Story
          </span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left — Text */}
          <div className="reveal-left">
            <h2 className="font-heading text-4xl md:text-6xl font-black text-white leading-tight mb-8">
              Built on a Foundation
              <br />
              <span className="text-shimmer">of Trust &amp; Excellence</span>
            </h2>
            <p className="font-body text-base text-white/60 leading-relaxed mb-6">
              For over 25 years, Citadel Roof &amp; Building Maintenance has been the trusted choice for homeowners, property managers, and developers across the Lower Mainland. Our team of certified professionals brings unmatched expertise to every project, no matter the scale.
            </p>
            <p className="font-body text-base text-white/60 leading-relaxed mb-10">
              We believe that a roof is more than protection — it&apos;s the crown of your investment. That&apos;s why we combine premium materials, cutting-edge techniques, and relentless attention to detail to deliver results that exceed expectations and stand the test of time.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map((v) => (
                <div key={v.label} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-accent-500/30 transition-colors duration-300">
                  <div className="w-10 h-10 flex items-center justify-center bg-accent-500/15 rounded-lg flex-shrink-0">
                    <i className={`${v.icon} text-accent-400 text-lg`}></i>
                  </div>
                  <div>
                    <p className="font-label text-sm font-semibold text-white mb-1">{v.label}</p>
                    <p className="font-body text-xs text-white/50 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Image + Stats */}
          <div className="reveal-right flex flex-col gap-6">
            <div className="relative rounded-2xl overflow-hidden img-zoom">
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20roofing%20crew%20team%20photo%20on%20completed%20commercial%20roof%20project%2C%20proud%20workers%20in%20safety%20gear%2C%20modern%20building%20background%2C%20Vancouver%20BC%20Canada%2C%20warm%20golden%20hour%20sunlight%2C%20cinematic%20team%20portrait%2C%20dramatic%20amber%20and%20warm%20tones%2C%20epic%20wide%20angle&width=760&height=500&seq=about-team&orientation=landscape"
                alt="Citadel Roofing Team"
                className="w-full h-72 object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/50 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-label text-xs text-white/60 tracking-wider uppercase">The Citadel Team</p>
                <p className="font-heading text-lg font-bold text-white">Vancouver&apos;s Finest Roofers</p>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <p className="font-label text-xs font-semibold tracking-[0.2em] uppercase text-accent-400 mb-5">
                Our Journey
              </p>
              <div className="relative">
                <div className="absolute left-[52px] top-0 bottom-0 w-px bg-white/10"></div>
                <div className="flex flex-col gap-4">
                  {milestones.map((m) => (
                    <div key={m.year} className="flex items-center gap-4">
                      <span className="font-heading text-sm font-bold text-accent-400 w-10 text-right flex-shrink-0">
                        {m.year}
                      </span>
                      <div className="relative z-10 w-3 h-3 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                      </div>
                      <p className="font-body text-sm text-white/60">{m.event}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications marquee */}
        <div className="reveal border-t border-white/10 pt-10">
          <p className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-white/30 text-center mb-8">
            Certifications &amp; Partnerships
          </p>
          <div className="marquee-container">
            <div className="inline-flex gap-16 animate-marquee">
              {['GAF Master Elite', 'BBB A+ Rated', 'RCABC Member', 'WCB Insured', 'IKO Shield Pro', 'CertainTeed SELECT ShingleMaster', 'GAF Master Elite', 'BBB A+ Rated', 'RCABC Member', 'WCB Insured', 'IKO Shield Pro', 'CertainTeed SELECT ShingleMaster'].map((cert, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3 flex-shrink-0"
                >
                  <i className="ri-medal-fill text-accent-500 text-sm"></i>
                  <span className="font-label text-sm font-medium text-white/60 whitespace-nowrap">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}