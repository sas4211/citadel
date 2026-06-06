import { useEffect, useRef, useState } from 'react';

export default function CinematicVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const sectionTop = sectionRef.current?.offsetTop ?? 0;
  const parallaxOffset = Math.max(0, (scrollY - sectionTop + 400) * 0.12);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-foreground-950 py-0">
      {/* Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, oklch(var(--primary-500) / 0.4), transparent 70%)',
            transform: `translateY(calc(-50% + ${parallaxOffset * 0.3}px))`,
          }}
        />
        <div
          className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, oklch(var(--accent-500) / 0.35), transparent 70%)',
            transform: `translateY(calc(-50% - ${parallaxOffset * 0.2}px))`,
          }}
        />
      </div>

      {/* Top label bar */}
      <div className="relative z-10 flex items-center justify-center py-16 md:py-20">
        <div className="flex flex-col items-center gap-5 text-center px-4">
          <div className="flex items-center gap-3">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-400">
              Citadel In Action
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-white leading-tight">
            Watch Our Craft
            <br />
            <span className="text-shimmer">Come To Life</span>
          </h2>
          <p className="font-body text-sm text-white/50 max-w-lg leading-relaxed">
            Cinematic 4K drone footage capturing the scale, precision, and artistry behind every Citadel roofing project — from first shingle to final seal.
          </p>
        </div>
      </div>

      {/* Cinematic Video Frame */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 pb-6">
        <div className="reveal relative">
          {/* Decorative frame lines */}
          <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-accent-500/60 rounded-tl-xl pointer-events-none z-20"></div>
          <div className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-accent-500/60 rounded-tr-xl pointer-events-none z-20"></div>
          <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b-2 border-l-2 border-primary-500/60 rounded-bl-xl pointer-events-none z-20"></div>
          <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-primary-500/60 rounded-br-xl pointer-events-none z-20"></div>

          {/* Video container */}
          <div className="relative rounded-2xl overflow-hidden bg-foreground-950 aspect-video">
            {!isPlaying ? (
              /* Thumbnail + play overlay */
              <div className="relative w-full h-full cursor-pointer group" onClick={() => setIsPlaying(true)}>
                <img
                  src="https://img.youtube.com/vi/UvYEXVfCScA/maxresdefault.jpg"
                  alt="Citadel Roofing — Commercial Roofing Promotional Video 4K Drone"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-foreground-950/30 via-transparent to-foreground-950/50"></div>
                <div className="absolute inset-0 bg-foreground-950/20 group-hover:bg-foreground-950/10 transition-all duration-500"></div>

                {/* Scan lines effect */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-5"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)',
                  }}
                ></div>

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Pulsing ring */}
                    <div className="absolute inset-0 rounded-full bg-primary-500/30 animate-ping"></div>
                    <div className="absolute inset-0 scale-125 rounded-full bg-primary-500/15 animate-ping" style={{ animationDelay: '0.3s' }}></div>
                    {/* Play button */}
                    <div className="relative w-24 h-24 flex items-center justify-center bg-primary-500/90 hover:bg-primary-500 backdrop-blur-sm rounded-full border border-primary-400/50 transition-all duration-300 group-hover:scale-110">
                      <i className="ri-play-fill text-white text-4xl ml-1"></i>
                    </div>
                  </div>
                </div>

                {/* Bottom info bar */}
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-base font-bold text-white">Commercial Roofing Promotional Video</p>
                    <p className="font-body text-xs text-white/50">4K Drone Footage · Extreme Aerial Productions</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2">
                    <i className="ri-4k-fill text-accent-400 text-base"></i>
                    <span className="font-label text-xs text-white/80 font-semibold whitespace-nowrap">4K Drone</span>
                  </div>
                </div>
              </div>
            ) : (
              /* YouTube Iframe */
              <iframe
                src="https://www.youtube.com/embed/UvYEXVfCScA?autoplay=1&rel=0&modestbranding=1&color=white"
                title="Commercial Roofing Promotional Video 4K Drone Footage"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full absolute inset-0"
              ></iframe>
            )}
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="reveal relative z-10 max-w-6xl mx-auto px-4 md:px-8 pt-6 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: 'ri-vidicon-fill', stat: '4K UHD', label: 'Drone Footage' },
            { icon: 'ri-camera-3-fill', stat: 'DJI', label: 'Professional Gear' },
            { icon: 'ri-building-2-fill', stat: '100+', label: 'Projects Documented' },
            { icon: 'ri-trophy-fill', stat: 'Award', label: 'Winning Craftsmanship' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 bg-white/6 border border-white/10 rounded-xl px-5 py-4 hover:border-accent-500/30 transition-colors duration-300"
            >
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <i className={`${item.icon} text-accent-400 text-xl`}></i>
              </div>
              <div>
                <p className="font-heading text-lg font-black text-white leading-none">{item.stat}</p>
                <p className="font-body text-xs text-white/40 mt-0.5">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}