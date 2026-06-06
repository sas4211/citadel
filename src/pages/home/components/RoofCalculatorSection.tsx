import { useEffect, useRef, useState } from 'react';

type RoofType = 'residential' | 'commercial' | 'strata' | 'industrial';
type Condition = 'good' | 'fair' | 'poor';
type Service = 'replacement' | 'repair' | 'inspection' | 'waterproofing';

const ROOF_TYPES = [
  { id: 'residential' as RoofType, label: 'Residential', icon: 'ri-home-5-fill', desc: 'Single family / townhouse', base: 9 },
  { id: 'commercial' as RoofType, label: 'Commercial', icon: 'ri-building-2-fill', desc: 'Office / retail / warehouse', base: 13 },
  { id: 'strata' as RoofType, label: 'Strata / Multi-Family', icon: 'ri-community-fill', desc: 'Condo / strata complex', base: 11 },
  { id: 'industrial' as RoofType, label: 'Industrial', icon: 'ri-building-3-fill', desc: 'Large industrial facility', base: 10 },
];

const SERVICES = [
  { id: 'replacement' as Service, label: 'Full Replacement', icon: 'ri-refresh-line', multiplier: 1.0 },
  { id: 'repair' as Service, label: 'Repair & Patch', icon: 'ri-tools-fill', multiplier: 0.3 },
  { id: 'inspection' as Service, label: 'Inspection Only', icon: 'ri-search-eye-line', multiplier: 0.05 },
  { id: 'waterproofing' as Service, label: 'Waterproofing', icon: 'ri-drop-fill', multiplier: 0.45 },
];

const CONDITIONS: { id: Condition; label: string; icon: string; desc: string; modifier: number }[] = [
  { id: 'good', label: 'Good Condition', icon: 'ri-checkbox-circle-fill', desc: 'Minor issues only', modifier: 0.9 },
  { id: 'fair', label: 'Fair Condition', icon: 'ri-error-warning-fill', desc: 'Visible wear & damage', modifier: 1.0 },
  { id: 'poor', label: 'Poor Condition', icon: 'ri-close-circle-fill', desc: 'Extensive damage', modifier: 1.2 },
];

const SIZE_PRESETS = [
  { label: '500 sq ft', value: 500 },
  { label: '1,500 sq ft', value: 1500 },
  { label: '3,000 sq ft', value: 3000 },
  { label: '5,000 sq ft', value: 5000 },
  { label: '10,000 sq ft', value: 10000 },
  { label: '20,000+ sq ft', value: 20000 },
];

function formatCurrency(n: number): string {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${Math.round(n / 1000)}K`;
  return `$${n.toLocaleString()}`;
}

export default function RoofCalculatorSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [roofType, setRoofType] = useState<RoofType>('residential');
  const [service, setService] = useState<Service>('replacement');
  const [condition, setCondition] = useState<Condition>('fair');
  const [sqft, setSqft] = useState(1500);
  const [showResult, setShowResult] = useState(false);
  const [animating, setAnimating] = useState(false);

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

  const selectedType = ROOF_TYPES.find((t) => t.id === roofType)!;
  const selectedService = SERVICES.find((s) => s.id === service)!;
  const selectedCondition = CONDITIONS.find((c) => c.id === condition)!;

  const baseRate = selectedType.base;
  const low = Math.round(baseRate * sqft * selectedService.multiplier * selectedCondition.modifier * 0.85);
  const high = Math.round(baseRate * sqft * selectedService.multiplier * selectedCondition.modifier * 1.15);

  const handleCalculate = () => {
    setAnimating(true);
    setTimeout(() => {
      setShowResult(true);
      setAnimating(false);
    }, 600);
  };

  const handleReset = () => {
    setShowResult(false);
  };

  return (
    <section ref={sectionRef} id="calculator" className="py-24 md:py-32 bg-background-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="reveal text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
              Free Estimate Tool
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight">
            Instant Roof Cost
            <br />
            <span className="text-primary-500">Calculator</span>
          </h2>
          <p className="font-body text-base text-foreground-600 max-w-xl mx-auto mt-6 leading-relaxed">
            Get a realistic ballpark estimate for your roofing project in under 60 seconds. No personal info required — just answers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Steps column — left 2/3 */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Step 1 — Roof Type */}
            <div className="reveal bg-background-50 rounded-2xl border border-background-200 p-6">
              <p className="font-label text-xs font-bold text-foreground-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-primary-500 text-white rounded-full text-xs font-black">1</span>
                Property Type
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {ROOF_TYPES.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => { setRoofType(type.id); setShowResult(false); }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      roofType === type.id
                        ? 'bg-primary-500 border-primary-400 text-white'
                        : 'bg-background-100 border-background-200 text-foreground-700 hover:border-primary-300 hover:bg-background-50'
                    }`}
                  >
                    <div className="w-10 h-10 flex items-center justify-center">
                      <i className={`${type.icon} text-2xl`}></i>
                    </div>
                    <span className="font-label text-xs font-semibold text-center leading-tight">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 — Service */}
            <div className="reveal bg-background-50 rounded-2xl border border-background-200 p-6">
              <p className="font-label text-xs font-bold text-foreground-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-primary-500 text-white rounded-full text-xs font-black">2</span>
                Service Required
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    onClick={() => { setService(svc.id); setShowResult(false); }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      service === svc.id
                        ? 'bg-accent-500 border-accent-400 text-white'
                        : 'bg-background-100 border-background-200 text-foreground-700 hover:border-accent-300 hover:bg-background-50'
                    }`}
                  >
                    <div className="w-10 h-10 flex items-center justify-center">
                      <i className={`${svc.icon} text-2xl`}></i>
                    </div>
                    <span className="font-label text-xs font-semibold text-center leading-tight whitespace-nowrap">{svc.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 — Condition */}
            <div className="reveal bg-background-50 rounded-2xl border border-background-200 p-6">
              <p className="font-label text-xs font-bold text-foreground-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-primary-500 text-white rounded-full text-xs font-black">3</span>
                Current Roof Condition
              </p>
              <div className="grid grid-cols-3 gap-3">
                {CONDITIONS.map((cond) => (
                  <button
                    key={cond.id}
                    onClick={() => { setCondition(cond.id); setShowResult(false); }}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      condition === cond.id
                        ? 'bg-secondary-500 border-secondary-400 text-white'
                        : 'bg-background-100 border-background-200 text-foreground-700 hover:border-secondary-300 hover:bg-background-50'
                    }`}
                  >
                    <div className="w-10 h-10 flex items-center justify-center">
                      <i className={`${cond.icon} text-2xl`}></i>
                    </div>
                    <span className="font-label text-xs font-semibold text-center leading-tight">{cond.label}</span>
                    <span className={`font-body text-xs text-center leading-tight ${condition === cond.id ? 'text-white/70' : 'text-foreground-400'}`}>{cond.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4 — Size */}
            <div className="reveal bg-background-50 rounded-2xl border border-background-200 p-6">
              <p className="font-label text-xs font-bold text-foreground-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center bg-primary-500 text-white rounded-full text-xs font-black">4</span>
                Estimated Roof Area
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {SIZE_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    onClick={() => { setSqft(preset.value); setShowResult(false); }}
                    className={`font-label text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      sqft === preset.value
                        ? 'bg-foreground-950 text-white border-foreground-800'
                        : 'bg-background-100 text-foreground-600 border-background-300 hover:border-foreground-400'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              {/* Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-body text-xs text-foreground-500">Custom size</span>
                  <span className="font-heading text-xl font-black text-foreground-950">{sqft.toLocaleString()} <span className="text-sm font-body font-normal text-foreground-500">sq ft</span></span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={50000}
                  step={100}
                  value={sqft}
                  onChange={(e) => { setSqft(Number(e.target.value)); setShowResult(false); }}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer accent-primary-500"
                  style={{ background: `linear-gradient(to right, oklch(var(--primary-500)) 0%, oklch(var(--primary-500)) ${((sqft - 200) / (50000 - 200)) * 100}%, oklch(var(--background-300)) ${((sqft - 200) / (50000 - 200)) * 100}%, oklch(var(--background-300)) 100%)` }}
                />
                <div className="flex justify-between mt-1">
                  <span className="font-body text-xs text-foreground-400">200 sq ft</span>
                  <span className="font-body text-xs text-foreground-400">50,000 sq ft</span>
                </div>
              </div>
            </div>
          </div>

          {/* Result / CTA column — right 1/3 */}
          <div className="lg:col-span-1 reveal-right flex flex-col gap-5 sticky top-28">

            {/* Summary card */}
            <div className="bg-background-50 rounded-2xl border border-background-200 p-6">
              <h3 className="font-heading text-lg font-bold text-foreground-950 mb-5">Your Estimate Summary</h3>
              <div className="flex flex-col gap-3 text-sm mb-5">
                {[
                  { label: 'Property Type', value: selectedType.label },
                  { label: 'Service', value: selectedService.label },
                  { label: 'Condition', value: selectedCondition.label },
                  { label: 'Area', value: `${sqft.toLocaleString()} sq ft` },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs text-foreground-500 uppercase tracking-wide">{row.label}</span>
                    <span className="font-label text-xs font-semibold text-foreground-900 text-right">{row.value}</span>
                  </div>
                ))}
              </div>

              {!showResult ? (
                <button
                  onClick={handleCalculate}
                  disabled={animating}
                  className="w-full flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 disabled:opacity-60 text-white font-label text-sm font-bold py-4 rounded-full transition-all duration-300 whitespace-nowrap"
                >
                  {animating ? (
                    <>
                      <i className="ri-loader-4-line animate-spin text-base"></i>
                      <span>Calculating...</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-calculator-fill text-base"></i>
                      <span>Calculate Estimate</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="flex flex-col gap-4">
                  {/* Result */}
                  <div className="bg-gradient-to-br from-primary-950 to-secondary-950 rounded-xl p-5 text-center border border-primary-800">
                    <p className="font-label text-xs text-white/50 uppercase tracking-widest mb-2">Estimated Range</p>
                    <p className="font-heading text-3xl font-black text-accent-400 leading-none">
                      {formatCurrency(low)} — {formatCurrency(high)}
                    </p>
                    <p className="font-body text-xs text-white/40 mt-2">CAD · Lower Mainland pricing</p>
                  </div>

                  {/* Disclaimer */}
                  <div className="bg-background-100 border border-background-200 rounded-xl p-4">
                    <div className="flex gap-2">
                      <i className="ri-information-line text-accent-600 text-base flex-shrink-0 mt-0.5"></i>
                      <p className="font-body text-xs text-foreground-500 leading-relaxed">
                        This is a general estimate based on typical Lower Mainland rates. Actual pricing depends on roof access, materials, and site conditions.
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-bold py-4 rounded-full transition-all duration-300 whitespace-nowrap"
                  >
                    <span>Get Your Free Exact Quote</span>
                    <i className="ri-arrow-right-line"></i>
                  </button>

                  <button
                    onClick={handleReset}
                    className="w-full text-center font-label text-xs text-foreground-400 hover:text-foreground-600 transition-colors duration-200 py-2 whitespace-nowrap"
                  >
                    Recalculate
                  </button>
                </div>
              )}
            </div>

            {/* Trust signals */}
            <div className="bg-gradient-to-br from-secondary-950 to-foreground-950 rounded-2xl border border-secondary-800 p-6">
              <p className="font-label text-xs font-bold text-white/50 uppercase tracking-widest mb-4">Why Get a Formal Quote?</p>
              <ul className="flex flex-col gap-3">
                {[
                  'Exact material specifications',
                  'Site-specific access factors',
                  'Current manufacturer pricing',
                  'Warranty options included',
                  'No obligation, always free',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                      <i className="ri-check-line text-accent-400 text-sm"></i>
                    </div>
                    <span className="font-body text-xs text-white/60 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="tel:+16047228811"
                className="mt-5 flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-label text-xs font-semibold py-3 rounded-full transition-all duration-300 whitespace-nowrap"
              >
                <i className="ri-phone-fill text-accent-400"></i>
                <span>Call 604-722-8811</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}