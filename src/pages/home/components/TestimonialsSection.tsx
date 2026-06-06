import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Michael Chen',
    role: 'Property Manager',
    company: 'Westside Properties Ltd.',
    avatar: 'MC',
    avatarBg: 'bg-accent-500',
    rating: 5,
    text: 'Citadel replaced the roofing on all 8 of our strata buildings simultaneously. The organization, professionalism, and quality of work was absolutely outstanding. Not a single complaint from residents. We will never use anyone else.',
    project: 'Strata Complex — 8 Buildings',
  },
  {
    id: 2,
    name: 'Sarah Thornton',
    role: 'Homeowner',
    company: 'West Vancouver',
    avatar: 'ST',
    avatarBg: 'bg-primary-500',
    rating: 5,
    text: 'From the initial estimate to the final walkthrough, the experience was flawless. The crew was respectful, efficient, and left our property immaculate. Our new cedar roof is absolutely beautiful — exactly what we envisioned.',
    project: 'Residential Cedar Shake',
  },
  {
    id: 3,
    name: 'David Park',
    role: 'Facilities Director',
    company: 'Pacific Industrial Corp.',
    avatar: 'DP',
    avatarBg: 'bg-secondary-500',
    rating: 5,
    text: 'We needed 80,000 sq ft of EPDM roofing on a very tight schedule. Citadel not only met the deadline but came in under budget. Their project management is world-class. Highly recommend for any large-scale commercial project.',
    project: 'Industrial EPDM — 80,000 sq ft',
  },
  {
    id: 4,
    name: 'Jennifer Walsh',
    role: 'Real Estate Developer',
    company: 'Walsh Developments Inc.',
    avatar: 'JW',
    avatarBg: 'bg-accent-600',
    rating: 5,
    text: 'I have worked with Citadel on 6 development projects over the past 10 years. Their consistency, quality, and reliability is unmatched in the industry. They understand what premium clients expect and always deliver.',
    project: 'Multi-Residential Development',
  },
  {
    id: 5,
    name: 'Robert Nakamura',
    role: 'Building Owner',
    company: 'Nakamura Holdings',
    avatar: 'RN',
    avatarBg: 'bg-primary-600',
    rating: 5,
    text: 'Had an emergency leak during a major storm. Called Citadel at 11pm and they had a team on site by 7am. The repair was permanent and the follow-up care was exceptional. This is what a true 24/7 emergency service looks like.',
    project: '24/7 Emergency Repair',
  },
  {
    id: 6,
    name: 'Amanda Foster',
    role: 'HOA President',
    company: 'Lonsdale Gardens Strata',
    avatar: 'AF',
    avatarBg: 'bg-accent-500',
    rating: 5,
    text: 'Our strata council was nervous about a $400k roofing project, but Citadel made the entire process seamless. Detailed proposals, constant communication, and the finished product looks incredible. Worth every penny.',
    project: 'Strata Roof Replacement',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: rating }).map((_, i) => (
        <i key={i} className="ri-star-fill text-accent-500 text-sm"></i>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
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

  // Auto-advance featured testimonial
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featured = testimonials[activeIdx];

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 md:py-32 bg-background-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="reveal flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
              Client Stories
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight max-w-2xl">
            Trusted by Property Owners
            <br />
            <span className="text-primary-500">Across the Region</span>
          </h2>

          {/* Rating summary */}
          <div className="flex items-center gap-4 mt-8">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <i key={i} className="ri-star-fill text-accent-500 text-xl"></i>
              ))}
            </div>
            <div className="h-6 w-px bg-background-300"></div>
            <p className="font-heading text-2xl font-black text-foreground-950">4.9</p>
            <div className="h-6 w-px bg-background-300"></div>
            <p className="font-body text-sm text-foreground-600">Based on 300+ reviews</p>
          </div>
        </div>

        {/* Featured Testimonial */}
        <div className="reveal mb-12">
          <div
            className="relative bg-gradient-to-br from-secondary-950 to-foreground-950 rounded-3xl p-8 md:p-12 overflow-hidden"
            key={featured.id}
          >
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/8 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-500/8 rounded-full blur-[60px]"></div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                {/* Quote mark */}
                <div className="font-heading text-8xl text-accent-500/20 leading-none mb-4 select-none">&ldquo;</div>
                <p className="font-body text-lg md:text-xl text-white/80 leading-relaxed -mt-8">
                  {featured.text}
                </p>
              </div>
              <div className="flex flex-col items-start md:items-end gap-6">
                <StarRating rating={featured.rating} />
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 flex items-center justify-center ${featured.avatarBg} rounded-2xl flex-shrink-0`}>
                    <span className="font-heading text-lg font-bold text-white">{featured.avatar}</span>
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold text-white">{featured.name}</p>
                    <p className="font-body text-sm text-white/50">{featured.role}</p>
                    <p className="font-body text-xs text-white/40">{featured.company}</p>
                  </div>
                </div>
                <div className="bg-white/8 border border-white/10 rounded-xl px-4 py-2">
                  <p className="font-label text-xs text-accent-400 font-semibold">Project:</p>
                  <p className="font-body text-xs text-white/60">{featured.project}</p>
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="relative z-10 flex items-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeIdx ? 'w-8 h-2 bg-accent-500' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => (
            <div
              key={t.id}
              className={`reveal card-radiant p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${
                idx === activeIdx
                  ? 'bg-primary-500 border-primary-400'
                  : 'bg-background-50 border-background-200 hover:border-background-300'
              }`}
              style={{ transitionDelay: `${idx * 60}ms` }}
              onClick={() => setActiveIdx(idx)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 flex items-center justify-center ${t.avatarBg} rounded-xl flex-shrink-0`}>
                    <span className="font-heading text-sm font-bold text-white">{t.avatar}</span>
                  </div>
                  <div>
                    <p className={`font-label text-sm font-semibold ${idx === activeIdx ? 'text-white' : 'text-foreground-950'}`}>{t.name}</p>
                    <p className={`font-body text-xs ${idx === activeIdx ? 'text-white/70' : 'text-foreground-500'}`}>{t.role}</p>
                  </div>
                </div>
                <StarRating rating={t.rating} />
              </div>
              <p className={`font-body text-sm leading-relaxed line-clamp-3 ${idx === activeIdx ? 'text-white/80' : 'text-foreground-600'}`}>
                &ldquo;{t.text}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}