import { useEffect, useRef, useState } from 'react';

const categories = ['All', 'Commercial', 'Residential', 'Strata', 'Industrial'];

const projects = [
  {
    id: 1,
    category: 'Commercial',
    title: 'Burnaby Corporate Centre',
    subtitle: 'TPO Roofing System — 45,000 sq ft',
    image: 'https://readdy.ai/api/search-image?query=Massive%20commercial%20flat%20roof%20completed%20with%20white%20TPO%20membrane%20on%20large%20corporate%20office%20building%2C%20aerial%20drone%20view%2C%20Vancouver%20Burnaby%20BC%20urban%20cityscape%2C%20dramatic%20sunset%20golden%20hour%2C%20cinematic%20wide%20angle%20aerial%20photography%2C%20warm%20amber%20sky%2C%20epic%20scale&width=700&height=520&seq=portfolio-1&orientation=landscape',
    year: '2024',
    featured: true,
  },
  {
    id: 2,
    category: 'Residential',
    title: 'West Vancouver Estate',
    subtitle: 'Slate Tile Roofing — Custom Installation',
    image: 'https://readdy.ai/api/search-image?query=Luxury%20west%20coast%20contemporary%20mansion%20with%20beautiful%20new%20slate%20tile%20roof%20installation%2C%20West%20Vancouver%20mountainside%20setting%2C%20lush%20Pacific%20Northwest%20forest%20backdrop%2C%20golden%20hour%20architectural%20photography%2C%20warm%20radiant%20light%2C%20stunning%20cinematic%20wide%20angle&width=600&height=440&seq=portfolio-2&orientation=landscape',
    year: '2024',
    featured: false,
  },
  {
    id: 3,
    category: 'Strata',
    title: 'North Shore Residences',
    subtitle: 'Modified Bitumen — 12 Buildings',
    image: 'https://readdy.ai/api/search-image?query=Modern%20strata%20townhouse%20complex%20with%20completed%20dark%20asphalt%20roofing%20system%2C%20North%20Shore%20North%20Vancouver%20BC%2C%20professional%20aerial%20view%2C%20lush%20green%20landscaping%2C%20dramatic%20overcast%20sky%20with%20light%20breaking%20through%2C%20cinematic%20documentary%20real%20estate%20photography&width=600&height=440&seq=portfolio-3&orientation=landscape',
    year: '2023',
    featured: false,
  },
  {
    id: 4,
    category: 'Industrial',
    title: 'Surrey Distribution Hub',
    subtitle: 'EPDM System — 80,000 sq ft',
    image: 'https://readdy.ai/api/search-image?query=Enormous%20industrial%20warehouse%20distribution%20centre%20with%20black%20EPDM%20rubber%20roof%20completed%2C%20Surrey%20BC%20industrial%20park%2C%20aerial%20bird%20eye%20view%2C%20dramatic%20sunset%20sky%20with%20orange%20and%20red%20hues%2C%20cinematic%20industrial%20photography%2C%20epic%20scale%20and%20grandeur&width=600&height=440&seq=portfolio-4&orientation=landscape',
    year: '2023',
    featured: false,
  },
  {
    id: 5,
    category: 'Residential',
    title: 'Coquitlam Heritage Home',
    subtitle: 'Cedar Shake Restoration',
    image: 'https://readdy.ai/api/search-image?query=Beautiful%20heritage%20craftsman%20home%20with%20brand%20new%20cedar%20shake%20shingle%20roof%2C%20Coquitlam%20BC%20suburban%20neighborhood%2C%20mature%20maple%20trees%20in%20autumn%20colors%2C%20warm%20golden%20afternoon%20light%2C%20cinematic%20architectural%20photography%2C%20rich%20warm%20tones%2C%20stunning%20composition&width=600&height=440&seq=portfolio-5&orientation=landscape',
    year: '2023',
    featured: false,
  },
  {
    id: 6,
    category: 'Commercial',
    title: 'Richmond Mall Rooftop',
    subtitle: 'Torch-On BUR System',
    image: 'https://readdy.ai/api/search-image?query=Large%20shopping%20mall%20rooftop%20with%20completed%20built-up%20roofing%20system%2C%20Richmond%20BC%20Canada%2C%20professional%20roofing%20crew%20finishing%20work%2C%20warm%20sunset%20light%2C%20aerial%20wide%20angle%20view%2C%20cinematic%20commercial%20construction%20photography%2C%20dramatic%20sky%2C%20amber%20and%20gold%20tones&width=600&height=440&seq=portfolio-6&orientation=landscape',
    year: '2022',
    featured: false,
  },
];

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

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
    <>
      <section id="portfolio" ref={sectionRef} className="py-24 md:py-32 bg-background-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <div className="reveal">
              <div className="flex items-center gap-3 mb-5">
                <div className="gold-divider w-10"></div>
                <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
                  Our Work
                </span>
              </div>
              <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight">
                Crafted With
                <br />
                <span className="text-primary-500">Precision</span>
              </h2>
            </div>
            <p className="reveal font-body text-base text-foreground-600 max-w-md leading-relaxed md:text-right">
              Every project tells a story of dedication, quality and professional excellence. Explore our portfolio of completed roofing projects across the Lower Mainland.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="reveal flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-label text-sm font-medium px-5 py-2 rounded-full transition-all duration-300 whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-primary-500 text-white'
                    : 'bg-background-200 text-foreground-600 hover:bg-background-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <div
                key={project.id}
                className="reveal card-radiant group relative rounded-2xl overflow-hidden cursor-pointer"
                style={{ transitionDelay: `${idx * 80}ms` }}
                onClick={() => setLightboxImg(project.image)}
              >
                {/* Image */}
                <div className="img-zoom relative h-64 w-full">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/80 via-foreground-950/20 to-transparent"></div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-14 h-14 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                      <i className="ri-zoom-in-line text-white text-2xl"></i>
                    </div>
                  </div>

                  {/* Category badge */}
                  <span className="absolute top-4 left-4 bg-accent-500/90 backdrop-blur-sm text-white font-label text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                    {project.category}
                  </span>
                  <span className="absolute top-4 right-4 bg-foreground-950/60 backdrop-blur-sm text-white/70 font-label text-xs px-3 py-1 rounded-full whitespace-nowrap">
                    {project.year}
                  </span>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-heading text-lg font-bold text-white mb-1">{project.title}</h3>
                  <p className="font-body text-xs text-white/60">{project.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* View All CTA */}
          <div className="reveal text-center mt-14">
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-3 bg-foreground-950 hover:bg-foreground-800 text-white font-label text-sm font-semibold px-10 py-4 rounded-full transition-all duration-300 whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <i className="ri-arrow-right-up-line"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-foreground-950/95 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full border border-white/20 text-white transition-colors duration-300"
            onClick={() => setLightboxImg(null)}
          >
            <i className="ri-close-line text-xl"></i>
          </button>
          <img
            src={lightboxImg}
            alt="Project"
            className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}