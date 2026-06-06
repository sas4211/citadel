import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 25, suffix: '+', label: 'Years of Excellence' },
  { value: 3500, suffix: '+', label: 'Projects Completed' },
  { value: 100, suffix: '%', label: 'Satisfaction Guarantee' },
  { value: 24, suffix: '/7', label: 'Emergency Service' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(ease * target));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background Image with Parallax feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://readdy.ai/api/search-image?query=Dramatic%20cinematic%20aerial%20view%20of%20premium%20roofing%20installation%20on%20luxury%20commercial%20building%20at%20golden%20hour%20sunset%2C%20warm%20amber%20and%20deep%20crimson%20sky%2C%20workers%20silhouetted%20against%20radiant%20light%2C%20epic%20scale%2C%20cinematic%20film%20photography%20style%2C%20rich%20warm%20tones%2C%20dramatic%20shadows&width=1800&height=1000&seq=hero-citadel-main&orientation=landscape"
          alt="Citadel Roofing — Professional Roofing Services"
          className="w-full h-full object-cover object-top"
        />
        {/* Multi-layer cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground-950/90 via-foreground-900/70 to-foreground-950/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/80 via-transparent to-foreground-950/30"></div>
        {/* Radiant amber light leak */}
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-accent-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/4 left-0 w-[400px] h-[300px] bg-primary-500/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-160px)]">

          {/* Left — Main Content */}
          <div className="flex flex-col gap-8 animate-fade-up">
            {/* Badge */}
            <div className="flex items-center gap-3 w-fit">
              <div className="gold-divider w-12"></div>
              <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-400">
                Vancouver&apos;s Premier Roofing Company
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] text-white">
              Roofing Built
              <br />
              to{' '}
              <span className="text-shimmer">Endure</span>
              <br />
              <em className="not-italic text-accent-400">the World.</em>
            </h1>

            <p className="font-body text-base md:text-lg text-white/70 max-w-xl leading-relaxed">
              Citadel Roof &amp; Building Maintenance delivers exceptional commercial and residential roofing solutions across the Lower Mainland. Over 25 years of unmatched craftsmanship, precision, and excellence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="animate-pulse-glow group flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-600 text-white font-label font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 whitespace-nowrap"
              >
                <span>Get Free Estimate</span>
                <div className="w-6 h-6 flex items-center justify-center rounded-full bg-white/20 group-hover:bg-white/30 transition-colors duration-300">
                  <i className="ri-arrow-right-line text-sm"></i>
                </div>
              </button>
              <button
                onClick={scrollToServices}
                className="group flex items-center justify-center gap-3 border border-white/30 hover:border-white/60 text-white font-label font-medium text-base px-8 py-4 rounded-full transition-all duration-300 whitespace-nowrap backdrop-blur-sm"
              >
                <i className="ri-play-circle-line text-accent-400 text-lg"></i>
                <span>Explore Services</span>
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-2">
              {['BBB Accredited', 'GAF Certified', 'WCB Insured', 'RCABC Member'].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-shield-check-fill text-accent-500"></i>
                  </div>
                  <span className="font-label text-xs text-white/60 whitespace-nowrap">{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Stats Card */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-6">
            <div className="bg-white/8 backdrop-blur-xl border border-white/15 rounded-2xl p-8 w-full max-w-sm">
              <p className="font-label text-xs font-semibold tracking-[0.2em] uppercase text-accent-400 mb-6">
                Our Track Record
              </p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1">
                    <div className="font-heading text-4xl font-black text-white leading-none">
                      <CountUp target={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="font-body text-xs text-white/50 leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Emergency line */}
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-500/20 animate-pulse">
                  <i className="ri-alarm-warning-fill text-primary-400"></i>
                </div>
                <div>
                  <p className="font-label text-xs font-semibold text-white">24/7 Emergency Response</p>
                  <p className="font-label text-xs text-white/50">Call 604-722-8811 anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
          <span className="font-label text-xs tracking-[0.2em] uppercase text-white/40">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        </div>
      </div>

      {/* Bottom stats bar (mobile) */}
      <div className="relative z-10 lg:hidden bg-foreground-950/80 backdrop-blur-xl border-t border-white/10 grid grid-cols-2 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center py-5 px-4 border-r border-white/10 last:border-r-0">
            <div className="font-heading text-2xl font-black text-white">
              <CountUp target={stat.value} suffix={stat.suffix} />
            </div>
            <p className="font-body text-xs text-white/40 text-center leading-tight mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}