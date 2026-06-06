import { useEffect, useRef, useState, FormEvent } from 'react';

const serviceOptions = [
  'Commercial Roofing',
  'Residential Roofing',
  'Strata Roofing',
  'Torch-On Roofing',
  'Waterproofing',
  'Repair & Maintenance',
  'Emergency Service',
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [message, setMessage] = useState('');
  const MAX_CHARS = 500;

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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.length > MAX_CHARS) return;
    setSubmitting(true);
    const form = e.currentTarget;
    const data = new URLSearchParams();
    const formData = new FormData(form);
    formData.forEach((value, key) => {
      data.append(key, value.toString());
    });
    try {
      await fetch('/api/form/d8h85fj700fk75v2061g', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://readdy.ai/api/search-image?query=Dramatic%20wide%20angle%20view%20of%20professional%20roofing%20crew%20working%20on%20large%20commercial%20building%20at%20dusk%2C%20warm%20amber%20city%20lights%20below%2C%20deep%20crimson%20and%20gold%20sunset%20sky%2C%20heroic%20silhouette%20composition%2C%20cinematic%20epic%20photography%2C%20Vancouver%20BC%20skyline%20background&width=1800&height=900&seq=contact-bg&orientation=landscape"
          alt="Contact Background"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground-950/95 via-foreground-950/85 to-foreground-950/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Info */}
          <div className="reveal-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="gold-divider w-10"></div>
              <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-400">
                Get In Touch
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl font-black text-white leading-tight mb-6">
              Ready to
              <br />
              <span className="text-shimmer">Elevate</span>
              <br />
              Your Roof?
            </h2>
            <p className="font-body text-base text-white/60 leading-relaxed mb-10 max-w-md">
              Contact Citadel today for a free, no-obligation estimate. Our team of roofing experts will assess your property and deliver a comprehensive solution tailored to your needs and budget.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-5 mb-10">
              {[
                { icon: 'ri-phone-fill', label: 'Call Us', value: '604-722-8811', href: 'tel:+16047228811' },
                { icon: 'ri-mail-fill', label: 'Email Us', value: 'info@citadelroofing.ca', href: 'mailto:info@citadelroofing.ca' },
                { icon: 'ri-map-pin-fill', label: 'Service Area', value: 'Greater Vancouver, BC & Lower Mainland', href: '#' },
                { icon: 'ri-time-fill', label: 'Business Hours', value: 'Mon–Fri: 7am–6pm | 24/7 Emergency', href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 flex items-center justify-center bg-white/10 group-hover:bg-accent-500/20 border border-white/15 rounded-xl transition-colors duration-300 flex-shrink-0">
                    <i className={`${item.icon} text-accent-400 text-lg`}></i>
                  </div>
                  <div>
                    <p className="font-label text-xs font-semibold text-white/40 uppercase tracking-wider">{item.label}</p>
                    <p className="font-body text-sm text-white/80 group-hover:text-white transition-colors duration-300">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Service areas */}
            <div className="flex flex-wrap gap-2">
              {['Vancouver', 'Burnaby', 'Surrey', 'North Shore', 'Richmond', 'Coquitlam', 'Langley', 'Delta'].map((area) => (
                <span key={area} className="bg-white/8 border border-white/15 text-white/50 font-label text-xs px-3 py-1.5 rounded-full whitespace-nowrap">
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="reveal-right">
            <div className="bg-white/8 backdrop-blur-xl border border-white/15 rounded-3xl p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                  <div className="w-20 h-20 flex items-center justify-center bg-accent-500/20 rounded-full border border-accent-500/30">
                    <i className="ri-check-double-fill text-accent-400 text-4xl"></i>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-white">Estimate Request Received!</h3>
                  <p className="font-body text-sm text-white/60 max-w-xs leading-relaxed">
                    Thank you for reaching out. Our team will contact you within 1 business day with a detailed estimate.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-semibold px-8 py-3 rounded-full transition-all duration-300 whitespace-nowrap"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-xl font-bold text-white mb-2">Free Estimate Request</h3>
                  <p className="font-body text-sm text-white/50 mb-8">No obligation. Response within 1 business day.</p>

                  <form
                    data-readdy-form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="first_name"
                          required
                          placeholder="John"
                          className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white placeholder-white/30 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="last_name"
                          required
                          placeholder="Smith"
                          className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white placeholder-white/30 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white placeholder-white/30 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                      />
                    </div>

                    <div>
                      <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="604-000-0000"
                        className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white placeholder-white/30 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                      />
                    </div>

                    <div>
                      <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300 appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-secondary-950 text-white">Select a service...</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} className="bg-secondary-950 text-white">{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                        Property Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        placeholder="123 Main St, Vancouver, BC"
                        className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white placeholder-white/30 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                      />
                    </div>

                    <div>
                      <label className="font-label text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">
                        Project Details
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value.slice(0, MAX_CHARS))}
                        placeholder="Describe your roofing project, current issues, or questions..."
                        className="w-full bg-white/10 border border-white/20 focus:border-accent-500 text-white placeholder-white/30 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300 resize-none"
                      />
                      <p className={`font-body text-xs mt-1 text-right ${message.length >= MAX_CHARS ? 'text-primary-400' : 'text-white/30'}`}>
                        {message.length}/{MAX_CHARS}
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || message.length > MAX_CHARS}
                      className="flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white font-label text-sm font-bold py-4 rounded-full transition-all duration-300 whitespace-nowrap mt-2"
                    >
                      {submitting ? (
                        <>
                          <i className="ri-loader-4-line animate-spin"></i>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Free Estimate Request</span>
                          <i className="ri-arrow-right-line"></i>
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}