import { useEffect, useRef } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';

export default function GolfTournamentPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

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

    const reveals = pageRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-background-50">
      <Navbar />

      <main className="pt-20">
        {/* Hero Banner Section */}
        <section
          className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden bg-cover bg-center"
          style={{
            backgroundImage: `url('https://lirp.cdn-website.com/62af49f1/dms3rep/multi/opt/CITADEL_Event_09132025_043-2880w.jpg')`,
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 z-0"></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 text-center reveal">
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
              Citadel Charity
              <br />
              <span className="text-shimmer">Golf Tournament 2026</span>
            </h1>
            <p className="font-body text-base md:text-lg text-white/80 max-w-2xl mx-auto mt-6 leading-relaxed">
              Supporting critical cancer care services at our local Oncology Department.
            </p>
          </div>
        </section>

        {/* Section 1: A Day That Makes a Difference */}
        <section className="py-20 md:py-28 bg-white border-b border-background-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Column - Poster Image */}
              <div className="reveal-left">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-background-200">
                  <img
                    src="https://lirp.cdn-website.com/62af49f1/dms3rep/multi/opt/3a.+2026+Charity+Golf+Tournament+-+INVITE-1920w.jpg"
                    alt="Golf tournament advertisement at Swaneset Bay Resort & Country Club, Sept 12, 2026. Sponsored by Citadel Roofing."
                    className="w-full h-auto object-cover max-h-[650px] hover:scale-105 transition-transform duration-750"
                  />
                </div>
              </div>

              {/* Right Column - Text & Downloads */}
              <div className="reveal-right flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-primary-500"></div>
                  <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-primary-500">
                    Outreach & Community
                  </span>
                </div>
                
                <h2 className="font-heading text-3xl md:text-5xl font-black text-foreground-950 leading-tight">
                  A Day That Makes
                  <br />
                  <span className="text-primary-500">a Difference</span>
                </h2>

                <div className="font-body text-base text-foreground-600 leading-relaxed flex flex-col gap-4">
                  <p>
                    The Citadel Charity Golf Tournament is more than just a round of golf — it’s an opportunity to come together as a community and support critical cancer care services close to home. Every swing, every sponsorship, and every registration helps provide resources, equipment, and compassionate support for patients and families relying on the Oncology Department. Your participation directly contributes to improving healthcare experiences for individuals facing some of life’s most challenging moments.
                  </p>
                  <p>
                    Set against the stunning backdrop of Swaneset Bay Resort & Golf Club, the event promises a memorable day filled with camaraderie, competition, and connection. From the 1:00 PM shotgun start to the evening buffet dinner, golfers will enjoy a well-organized tournament atmosphere with exciting on-course activities and special surprises. Whether you're registering as an individual or bringing a full team, this event offers the perfect blend of sport, networking, and meaningful impact.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <a
                    href="https://irp.cdn-website.com/62af49f1/files/uploaded/SPONSOR+PACKAGE+-+Charity+Golf+Tournament+2026.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-label font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-primary-500/20"
                  >
                    <i className="ri-file-pdf-fill text-lg"></i>
                    <span>Explore Sponsor Package</span>
                  </a>
                  <a
                    href="https://irp.cdn-website.com/62af49f1/files/uploaded/3b.+REGISTRATION+FORM+-+2026+Charity+Golf+Tournament.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 border border-foreground-950/20 hover:border-foreground-950/40 text-foreground-950 font-label font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-300"
                  >
                    <i className="ri-download-cloud-2-fill text-lg text-primary-500"></i>
                    <span>Download Registration Form</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Register & Support Today */}
        <section className="py-20 md:py-28 bg-background-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Column - Content */}
              <div className="reveal-left order-2 lg:order-1 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-accent-500"></div>
                  <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
                    Get Involved
                  </span>
                </div>
                
                <h2 className="font-heading text-3xl md:text-5xl font-black text-foreground-950 leading-tight">
                  Register &amp;
                  <br />
                  <span className="text-primary-500">Support Today</span>
                </h2>

                <p className="font-body text-base text-foreground-600 leading-relaxed">
                  Be part of something bigger than the game. By registering or becoming a sponsor, you’re helping raise essential funds for local cancer care while enjoying an exceptional golf experience. Gather your team, invite your colleagues, and secure your spot for September 12, 2026. Together, we can drive meaningful change — one swing at a time.
                </p>

                <div className="mt-4">
                  <button
                    onClick={() => {
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-label font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-300 shadow-lg hover:shadow-primary-500/20"
                  >
                    <span>Contact Us</span>
                    <i className="ri-arrow-right-line"></i>
                  </button>
                </div>
              </div>

              {/* Right Column - Pirate costume photo */}
              <div className="reveal-right order-1 lg:order-2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-background-200">
                  <img
                    src="https://lirp.cdn-website.com/62af49f1/dms3rep/multi/opt/CITADEL_Event_09132025_020-1920w.jpg"
                    alt="Four people in pirate costumes posing on a golf course. One raises a sword, another holds a treasure map."
                    className="w-full h-auto object-cover max-h-[500px] hover:scale-105 transition-transform duration-750"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
