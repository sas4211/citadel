import { useEffect, useRef, useState, FormEvent } from 'react';

const leadReasons = [
  { icon: 'ri-file-list-3-line', label: 'Free Inspection Report', desc: 'Get a detailed roof condition assessment at no cost' },
  { icon: 'ri-calculator-line', label: 'Custom Quote', desc: 'Personalized estimate tailored to your property' },
  { icon: 'ri-timer-flash-line', label: 'Same-Day Response', desc: 'We respond to all inquiries within hours, not days' },
];

export default function LeadCaptureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedReason, setSelectedReason] = useState('');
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
      await fetch('/api/form/d8h8mc1hmtkvo7bfqhj0', {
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
    <section id="lead-capture" ref={sectionRef} className="py-24 md:py-32 bg-background-100 relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Left — Why Submit */}
          <div className="lg:col-span-2 reveal-left">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-divider w-10"></div>
              <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
                Get Started
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-black text-foreground-950 leading-tight mb-6">
              Claim Your
              <br />
              <span className="text-shimmer">Free Roof</span>
              <br />
              Assessment
            </h2>
            <p className="font-body text-base text-foreground-600 leading-relaxed mb-10 max-w-md">
              Whether you&apos;re planning a replacement, investigating a leak, or just want peace of mind — our experts will provide a thorough evaluation with no strings attached.
            </p>

            {/* Reason cards */}
            <div className="flex flex-col gap-4 mb-10">
              {leadReasons.map((r) => (
                <button
                  key={r.label}
                  onClick={() => {
                    setSelectedReason(r.label);
                    document.getElementById('lead-form-reason')?.setAttribute('value', r.label);
                  }}
                  className={`flex items-start gap-4 p-4 rounded-xl border text-left transition-all duration-300 ${
                    selectedReason === r.label
                      ? 'bg-primary-500/8 border-primary-500/30'
                      : 'bg-background-50 border-background-200 hover:border-background-300'
                  }`}
                >
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg flex-shrink-0 ${
                    selectedReason === r.label ? 'bg-primary-500/15' : 'bg-background-200'
                  }`}>
                    <i className={`${r.icon} text-lg ${selectedReason === r.label ? 'text-primary-500' : 'text-foreground-500'}`}></i>
                  </div>
                  <div>
                    <p className={`font-label text-sm font-semibold ${selectedReason === r.label ? 'text-primary-600' : 'text-foreground-950'}`}>{r.label}</p>
                    <p className="font-body text-xs text-foreground-500 mt-0.5">{r.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: 'ri-shield-check-line', text: 'No Obligation' },
                { icon: 'ri-lock-line', text: 'Your Data is Safe' },
                { icon: 'ri-flashlight-line', text: 'Response &lt; 24hr' },
              ].map((t) => (
                <div key={t.text} className="flex items-center gap-2 bg-background-50 border border-background-200 rounded-full px-4 py-2">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className={`${t.icon} text-accent-500 text-sm`}></i>
                  </div>
                  <span className="font-label text-xs text-foreground-500 whitespace-nowrap" dangerouslySetInnerHTML={{ __html: t.text }} />
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3 reveal-right">
            <div className="bg-background-50 border border-background-200 rounded-3xl p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-5">
                  <div className="w-20 h-20 flex items-center justify-center bg-primary-500/15 rounded-full border border-primary-500/20">
                    <i className="ri-check-double-fill text-primary-500 text-4xl"></i>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-foreground-950">Assessment Request Received!</h3>
                  <p className="font-body text-sm text-foreground-500 max-w-xs leading-relaxed">
                    Thank you! One of our roofing specialists will contact you within 24 hours to schedule your complimentary roof assessment.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setSelectedReason('');
                    }}
                    className="mt-2 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-semibold px-8 py-3 rounded-full transition-all duration-300 whitespace-nowrap"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="font-heading text-2xl font-bold text-foreground-950 mb-2">Free Roof Assessment</h3>
                    <p className="font-body text-sm text-foreground-500">Complete this form and we&apos;ll be in touch within 24 hours.</p>
                  </div>

                  <form
                    data-readdy-form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="lead-name" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                          Full Name *
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          name="name"
                          required
                          placeholder="John Smith"
                          className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 placeholder-foreground-300 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label htmlFor="lead-email" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                          Email Address *
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          name="email"
                          required
                          placeholder="john@example.com"
                          className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 placeholder-foreground-300 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                        />
                      </div>
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="lead-phone" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                          Phone Number *
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          name="phone"
                          required
                          placeholder="604-000-0000"
                          className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 placeholder-foreground-300 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                        />
                      </div>
                      <div>
                        <label htmlFor="lead-property" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                          Property Type
                        </label>
                        <select
                          id="lead-property"
                          name="property_type"
                          className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300 appearance-none cursor-pointer"
                        >
                          <option value="">Select property type</option>
                          <option value="residential">Residential — House</option>
                          <option value="townhouse">Residential — Townhouse</option>
                          <option value="strata">Strata / Condo Complex</option>
                          <option value="commercial">Commercial Building</option>
                          <option value="industrial">Industrial Facility</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label htmlFor="lead-address" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                        Property Address
                      </label>
                      <input
                        id="lead-address"
                        type="text"
                        name="address"
                        placeholder="123 Main St, Vancouver, BC"
                        className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 placeholder-foreground-300 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300"
                      />
                    </div>

                    {/* Concern */}
                    <div>
                      <label htmlFor="lead-reason" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                        Primary Concern
                      </label>
                      <select
                        id="lead-reason"
                        name="concern"
                        className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300 appearance-none cursor-pointer"
                      >
                        <option value="">What brings you here?</option>
                        <option value="leak">Active Leak / Water Damage</option>
                        <option value="replacement">Planning Roof Replacement</option>
                        <option value="inspection">Routine Inspection</option>
                        <option value="new">New Construction</option>
                        <option value="estimate">Estimate / Quote Only</option>
                        <option value="emergency">Emergency — Need Immediate Help</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="lead-message" className="font-label text-xs font-semibold text-foreground-600 uppercase tracking-wider mb-2 block">
                        Tell Us About Your Project
                      </label>
                      <textarea
                        id="lead-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value.slice(0, MAX_CHARS))}
                        placeholder="Describe your roofing needs, concerns, or project details..."
                        className="w-full bg-background-100 border border-background-200 focus:border-primary-500 text-foreground-950 placeholder-foreground-300 font-body text-sm rounded-xl px-4 py-3 outline-none transition-colors duration-300 resize-none"
                      />
                      <p className={`font-body text-xs mt-1 text-right ${message.length >= MAX_CHARS ? 'text-primary-500' : 'text-foreground-400'}`}>
                        {message.length}/{MAX_CHARS}
                      </p>
                    </div>

                    {/* Hidden reason field */}
                    <input type="hidden" name="selected_reason" value={selectedReason} />

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting || message.length > MAX_CHARS}
                      className="flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white font-label text-sm font-bold py-4 rounded-full transition-all duration-300 whitespace-nowrap"
                    >
                      {submitting ? (
                        <>
                          <i className="ri-loader-4-line animate-spin"></i>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Request Free Assessment</span>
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