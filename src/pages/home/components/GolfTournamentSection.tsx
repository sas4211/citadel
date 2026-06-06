import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function GolfTournamentSection() {
  const navigate = useNavigate();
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
    <section
      id="golf-tournament"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden bg-background-100 border-t border-b border-background-200"
    >
      {/* Radiant glow blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Image Preview */}
          <div className="reveal-left">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-background-200 group img-zoom">
              <img
                src="https://lirp.cdn-website.com/62af49f1/dms3rep/multi/opt/3a.+2026+Charity+Golf+Tournament+-+INVITE-1920w.jpg"
                alt="Citadel Charity Golf Tournament 2026 Advertisement"
                className="w-full h-auto object-cover max-h-[500px] group-hover:scale-105 transition-transform duration-750"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/40 to-transparent pointer-events-none"></div>
            </div>
          </div>

          {/* Right Column - Text & CTA */}
          <div className="reveal-right flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="gold-divider w-10"></div>
              <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
                Community Outreach
              </span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl font-black text-foreground-950 leading-tight">
              Citadel Charity
              <br />
              <span className="text-primary-500">Golf Tournament 2026</span>
            </h2>

            <h3 className="font-heading text-xl font-bold text-foreground-900 leading-snug">
              A Day That Makes a Difference
            </h3>

            <p className="font-body text-base text-foreground-600 leading-relaxed">
              The Citadel Charity Golf Tournament is more than just a round of golf — it’s an opportunity to come together as a community and support critical cancer care services close to home. Every swing, every sponsorship, and every registration helps provide resources, equipment, and compassionate support for patients and families relying on the Oncology Department.
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/citadel-charity-golf-tournament-2026')}
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-label font-bold text-sm px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-primary-500/20"
              >
                <span>Learn More</span>
                <i className="ri-arrow-right-line"></i>
              </button>
              
              <a
                href="https://irp.cdn-website.com/62af49f1/files/uploaded/3b.+REGISTRATION+FORM+-+2026+Charity+Golf+Tournament.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-foreground-950/20 hover:border-foreground-950/40 text-foreground-950 font-label font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300"
              >
                <i className="ri-download-cloud-2-fill text-primary-500"></i>
                <span>Download Form</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
