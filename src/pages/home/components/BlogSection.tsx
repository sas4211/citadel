import { useEffect, useRef, useState } from 'react';

const categories = ['All', 'Maintenance', 'Seasonal', 'Buying Guide', 'Industry'];

const articles = [
  {
    id: 1,
    title: 'Spring Roof Maintenance Checklist: 10 Steps to Protect Your Investment',
    excerpt: 'Winter takes a heavy toll on your roof. Our comprehensive spring checklist covers everything from shingle inspection to gutter cleaning, helping Vancouver homeowners prevent costly damage before it starts.',
    category: 'Seasonal',
    readTime: '8 min',
    date: 'Mar 15, 2026',
    image: 'https://readdy.ai/api/search-image?query=Professional%20roofer%20inspecting%20residential%20shingle%20roof%20during%20spring%20season%2C%20beautiful%20cherry%20blossom%20trees%20in%20background%2C%20Vancouver%20BC%20neighborhood%2C%20warm%20morning%20sunlight%2C%20cinematic%20documentary%20photography%2C%20copper%20and%20green%20tones%2C%20clean%20crisp%20composition&width=640&height=420&seq=blog-spring&orientation=landscape',
    featured: true,
    tags: ['Spring', 'Maintenance', 'Checklist'],
    slug: 'spring-roof-maintenance-checklist',
    author: 'Citadel Roofing Experts',
  },
  {
    id: 2,
    title: 'Flat Roof vs Pitched Roof: Which System is Right for Your Vancouver Property?',
    excerpt: 'The Lower Mainland climate demands specific roofing solutions. Compare flat and pitched roofing systems including cost, lifespan, drainage performance, and maintenance requirements for BC weather.',
    category: 'Buying Guide',
    readTime: '12 min',
    date: 'Feb 28, 2026',
    image: 'https://readdy.ai/api/search-image?query=Side%20by%20side%20comparison%20of%20modern%20flat%20roof%20commercial%20building%20and%20traditional%20pitched%20roof%20residential%20home%2C%20Vancouver%20BC%20architecture%2C%20Pacific%20Northwest%20setting%2C%20overcast%20soft%20lighting%2C%20educational%20editorial%20photography%2C%20neutral%20warm%20tones&width=640&height=420&seq=blog-flat-pitched&orientation=landscape',
    featured: false,
    tags: ['Flat Roof', 'Pitched Roof', 'Comparison'],
    slug: 'flat-roof-vs-pitched-roof-vancouver',
    author: 'Citadel Roofing Experts',
  },
  {
    id: 3,
    title: 'How to Spot Roof Damage Early: 7 Warning Signs Every Homeowner Should Know',
    excerpt: 'Early detection saves thousands. Learn the subtle signs of roof deterioration — from attic stains to curling shingles — and when to call a professional before a small issue becomes a major repair.',
    category: 'Maintenance',
    readTime: '6 min',
    date: 'Apr 2, 2026',
    image: 'https://readdy.ai/api/search-image?query=Close-up%20detail%20shot%20of%20damaged%20asphalt%20shingle%20with%20curling%20edges%20and%20granule%20loss%2C%20professional%20inspection%20perspective%2C%20warm%20natural%20daylight%2C%20crisp%20focus%20on%20texture%20and%20deterioration%2C%20educational%20diagnostic%20photography%2C%20warm%20earth%20tones&width=640&height=420&seq=blog-spot-damage&orientation=landscape',
    featured: false,
    tags: ['Damage', 'DIY', 'Inspection'],
    slug: 'spot-roof-damage-early-warning-signs',
    author: 'Citadel Roofing Experts',
  },
  {
    id: 4,
    title: 'Winter Roofing in BC: Why Off-Season Installation Is Not Only Possible — It Is Smart',
    excerpt: 'Many believe roofing stops when temperatures drop. Modern materials and techniques allow year-round installation in the Lower Mainland, often with better pricing and faster scheduling during winter months.',
    category: 'Industry',
    readTime: '10 min',
    date: 'Jan 10, 2026',
    image: 'https://readdy.ai/api/search-image?query=Professional%20roofing%20crew%20installing%20new%20roof%20during%20crisp%20winter%20conditions%2C%20snow-capped%20North%20Shore%20mountains%20in%20distant%20background%2C%20Vancouver%20BC%2C%20cool%20blue%20and%20warm%20amber%20color%20contrast%2C%20cinematic%20wide%20shot%2C%20dramatic%20winter%20light&width=640&height=420&seq=blog-winter&orientation=landscape',
    featured: false,
    tags: ['Winter', 'Installation', 'Myths'],
    slug: 'winter-roofing-bc-off-season-installation',
    author: 'Citadel Roofing Experts',
  },
  {
    id: 5,
    title: 'The Ultimate Guide to Strata Roof Replacement: Planning, Budgeting, and Execution',
    excerpt: 'Managing a strata roof project requires coordination, compliance, and clear communication. Our guide walks strata councils through assessment, contractor selection, budgeting, and minimizing resident disruption.',
    category: 'Buying Guide',
    readTime: '15 min',
    date: 'Mar 22, 2026',
    image: 'https://readdy.ai/api/search-image?query=Large%20strata%20condominium%20complex%20with%20professional%20roofing%20project%20underway%2C%20multiple%20buildings%2C%20organized%20construction%20site%2C%20Vancouver%20BC%2C%20bright%20afternoon%20light%2C%20professional%20architectural%20photography%2C%20clean%20modern%20composition&width=640&height=420&seq=blog-strata&orientation=landscape',
    featured: false,
    tags: ['Strata', 'Replacement', 'Planning'],
    slug: 'strata-roof-replacement-guide-planning-budgeting',
    author: 'Citadel Roofing Experts',
  },
  {
    id: 6,
    title: 'Gutter Care 101: The Overlooked Hero of Roof Longevity',
    excerpt: 'Clogged gutters cause more roof damage than storms. Discover proper gutter maintenance schedules, leaf guard options, and how clean gutters can extend your roof lifespan by years in rainy BC.',
    category: 'Maintenance',
    readTime: '5 min',
    date: 'Apr 18, 2026',
    image: 'https://readdy.ai/api/search-image?query=Professional%20technician%20cleaning%20residential%20gutters%20with%20specialized%20tools%2C%20autumn%20leaves%20and%20debris%20being%20removed%2C%20beautiful%20Vancouver%20neighborhood%20setting%2C%20warm%20fall%20afternoon%20light%2C%20crisp%20clean%20photography%2C%20educational%20how-to%20style&width=640&height=420&seq=blog-gutter&orientation=landscape',
    featured: false,
    tags: ['Gutters', 'Maintenance', 'Prevention'],
    slug: 'gutter-care-roof-longevity-maintenance-101',
    author: 'Citadel Roofing Experts',
  },
];

function generateArticleSchema(article: typeof articles[0]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.date,
    author: {
      '@type': 'Organization',
      name: article.author,
      url: 'https://www.citadelroofing.ca/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Citadel Roof & Building Maintenance',
      url: 'https://www.citadelroofing.ca/',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.citadelroofing.ca/resources/${article.slug}`,
    },
  };
}

function ArticleSchemaScript({ article }: { article: typeof articles[0] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(generateArticleSchema(article)) }}
    />
  );
}

function ArticleCard({ article, isFeatured }: { article: typeof articles[0]; isFeatured?: boolean }) {
  return (
    <article
      className={`reveal card-radiant group rounded-2xl overflow-hidden bg-background-50 border border-background-200 hover:border-accent-500/30 transition-all duration-500 ${
        isFeatured ? 'lg:col-span-2 lg:flex' : ''
      }`}
    >
      {/* Article structured data */}
      <ArticleSchemaScript article={article} />

      {/* Image */}
      <div className={`img-zoom relative overflow-hidden ${isFeatured ? 'lg:w-1/2 lg:flex-shrink-0' : 'w-full'}`}>
        <img
          src={article.image}
          alt={article.title}
          className={`w-full object-cover object-top ${isFeatured ? 'h-full min-h-64' : 'h-52'}`}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground-950/60 to-transparent pointer-events-none"></div>
        {/* Category tag */}
        <span className="absolute top-4 left-4 bg-accent-500 text-white font-label text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
          {article.category}
        </span>
        {isFeatured && (
          <span className="absolute top-4 right-4 bg-primary-500 text-white font-label text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className={`p-6 flex flex-col ${isFeatured ? 'lg:w-1/2 lg:justify-center' : ''}`}>
        {/* Meta */}
        <div className="flex items-center gap-4 mb-3">
          <span className="font-label text-xs text-foreground-400 flex items-center gap-1.5">
            <i className="ri-calendar-line text-sm"></i>
            {article.date}
          </span>
          <span className="font-label text-xs text-foreground-400 flex items-center gap-1.5">
            <i className="ri-time-line text-sm"></i>
            {article.readTime} read
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-heading font-bold text-foreground-950 group-hover:text-primary-500 transition-colors duration-300 ${isFeatured ? 'text-2xl md:text-3xl' : 'text-lg'} mb-3 leading-tight`}>
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="font-body text-sm text-foreground-600 leading-relaxed mb-5 flex-1">
          {article.excerpt}
        </p>

        {/* Tags + CTA */}
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="bg-background-100 border border-background-200 text-foreground-500 font-label text-xs px-2.5 py-1 rounded-full whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            onClick={() => document.querySelector('#lead-capture')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-1.5 text-primary-500 hover:text-primary-600 font-label text-sm font-semibold transition-colors duration-300 whitespace-nowrap flex-shrink-0 ml-3"
          >
            <span>Read More</span>
            <i className="ri-arrow-right-line group-hover/btn:translate-x-1 transition-transform duration-300 text-sm"></i>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function BlogSection() {
  const [activeCategory, setActiveCategory] = useState('All');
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
    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const filtered = activeCategory === 'All'
    ? articles
    : articles.filter((a) => a.category === activeCategory);

  const featuredArticle = articles.find((a) => a.featured);
  const regularArticles = filtered.filter((a) => !a.featured);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="reveal flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="gold-divider w-10"></div>
            <span className="font-label text-xs font-semibold tracking-[0.25em] uppercase text-accent-600">
              Knowledge Hub
            </span>
            <div className="gold-divider w-10"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-foreground-950 leading-tight">
            Roofing Tips &amp;
            <br />
            <span className="text-primary-500">Expert Guides</span>
          </h2>
          <p className="font-body text-base text-foreground-600 max-w-xl mt-5 leading-relaxed">
            Expert advice, maintenance checklists, and industry insights from Vancouver&apos;s most trusted roofing professionals. Stay informed, protect your investment.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12" style={{ transitionDelay: '100ms' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-label text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-primary-500 text-white'
                  : 'bg-background-50 text-foreground-600 border border-background-200 hover:border-background-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        {activeCategory === 'All' && featuredArticle && (
          <div className="mb-8">
            <ArticleCard article={featuredArticle} isFeatured />
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularArticles.map((article, idx) => (
            <div key={article.id} style={{ transitionDelay: `${(idx + 1) * 80}ms` }}>
              <ArticleCard article={article} />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="reveal flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 flex items-center justify-center bg-background-200 rounded-full mb-5">
              <i className="ri-article-line text-foreground-400 text-3xl"></i>
            </div>
            <p className="font-heading text-xl font-bold text-foreground-950 mb-2">No articles in this category yet</p>
            <p className="font-body text-sm text-foreground-500 max-w-xs">
              We are working on new content. Check back soon or browse other categories.
            </p>
            <button
              onClick={() => setActiveCategory('All')}
              className="mt-5 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 whitespace-nowrap"
            >
              View All Articles
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="reveal mt-16 text-center" style={{ transitionDelay: '600ms' }}>
          <p className="font-body text-base text-foreground-500 mb-6">
            Need personalized advice from a roofing expert?
          </p>
          <button
            onClick={() => document.querySelector('#lead-capture')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-3 bg-primary-500 hover:bg-primary-600 text-white font-label text-sm font-bold px-8 py-4 rounded-full transition-all duration-300 whitespace-nowrap"
          >
            <span>Get Your Free Assessment</span>
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>
    </section>
  );
}