import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import {
  BLOG_ARTICLES,
  BUSINESS,
  BlogArticle,
  PageRoute,
  SERVICES,
  ServiceId,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface BlogPageProps {
  initialArticleId?: string;
  onNavigate: (page: PageRoute, serviceId?: ServiceId) => void;
}

const BLOG_CATEGORIES: Array<'All' | BlogArticle['category']> = [
  'All',
  'Seasonal Care',
  'Washing Machine',
  'Refrigerator',
  'AC Repair',
  'Microwave Oven',
];

export function BlogPage({ initialArticleId, onNavigate }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogArticle['category']>('All');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(initialArticleId || null);

  useEffect(() => {
    setActiveArticleId(initialArticleId || null);
  }, [initialArticleId]);

  const activeArticle = activeArticleId
    ? BLOG_ARTICLES.find((item) => item.id === activeArticleId) || null
    : null;

  const filteredArticles =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((item) => item.category === selectedCategory);

  const openArticle = (id: string) => {
    setActiveArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeArticle) {
    const relatedService = SERVICES.find((s) => s.id === activeArticle.relatedService);
    const otherArticles = BLOG_ARTICLES.filter((a) => a.id !== activeArticle.id).slice(0, 3);

    return (
      <main className="bg-white min-h-[70vh]">
        <article className="max-w-[820px] mx-auto px-5 sm:px-8 py-10 lg:py-16">
          <button
            type="button"
            onClick={() => {
              setActiveArticleId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#556578] hover:text-[#0B5CAD] transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all care guides</span>
          </button>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#556578]">
              <span className="font-medium text-[#0B5CAD]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.author}</span>
            </div>

            <h1
              className="font-bold tracking-[-0.025em] leading-[1.12] text-[#0F1F33]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              {activeArticle.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#556578]">
              {activeArticle.excerpt}
            </p>
          </div>

          {activeArticle.image && (
            <SafeImage
              src={activeArticle.image}
              alt={activeArticle.imageAlt || activeArticle.title}
              fallbackTitle={activeArticle.title}
              eager
              wrapperClassName="w-full aspect-[16/9] rounded-lg border border-[#DDE4EC] my-8"
            />
          )}

          <div className="space-y-8 pt-2">
            {activeArticle.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F1F33] tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-[1.7] text-[#334155]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1 pl-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-base leading-relaxed text-[#334155] flex items-start gap-2.5"
                      >
                        <span className="text-[#0B5CAD] font-bold">·</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="bg-[#EEF4FA] border border-[#CFE0F2] rounded-lg p-6 space-y-2">
              <p className="text-xs font-semibold text-[#0B5CAD]">Quick Technician Tip</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#0F1F33]">
                {activeArticle.quickTip}
              </p>
            </div>
          </div>

          {/* CTA inside article */}
          <div className="mt-10 pt-8 border-t border-[#DDE4EC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-base font-bold text-[#0F1F33]">
                Need hands-on help in Chikkamagaluru?
              </p>
              <p className="text-sm text-[#556578] mt-0.5">
                Speak with {BUSINESS.name} for same-day inspection.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {relatedService && (
                <button
                  type="button"
                  onClick={() => onNavigate('services', relatedService.id)}
                  className="px-4 py-2.5 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FB] text-sm font-medium text-[#0F1F33] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {relatedService.shortTitle} Service
                </button>
              )}
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </article>

        {/* Related guides */}
        <section className="bg-[#F7F9FB] border-t border-[#DDE4EC]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
            <h2 className="text-2xl font-bold text-[#0F1F33] mb-6">More care guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherArticles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => openArticle(article.id)}
                  className="text-left bg-white border border-[#DDE4EC] hover:border-[#0B5CAD]/50 rounded-lg p-6 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div>
                    <p className="text-xs text-[#556578] mb-2">
                      {article.category} · {article.readTime}
                    </p>
                    <h3 className="text-lg font-bold text-[#0F1F33] leading-snug">
                      {article.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CAD]">
                    <span>Read guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    );
  }

  const featured = filteredArticles[0];
  const rest = filteredArticles.slice(1);

  return (
    <main>
      {/* Header */}
      <section className="bg-white border-b border-[#DDE4EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#0B5CAD]">Blog & Care Guides</p>
            <h1
              className="font-bold tracking-[-0.025em] leading-[1.1] text-[#0F1F33]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Practical advice for keeping home appliances running longer
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#556578]">
              Written by our Chikkamagaluru repair technicians covering monsoon humidity, error codes, cooling tips, and safe troubleshooting.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF4FA] rounded-lg"
          >
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-white text-[#0F1F33] shadow-xs'
                    : 'text-[#334155] hover:text-[#0F1F33]'
                }`}
              >
                {category === 'All' ? 'All Guides' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-10">
        {featured && (
          <article className="bg-white border border-[#DDE4EC] rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {featured.image ? (
                <div className="lg:col-span-7">
                  <SafeImage
                    src={featured.image}
                    alt={featured.imageAlt || featured.title}
                    fallbackTitle={featured.title}
                    eager
                    wrapperClassName="w-full aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                  />
                </div>
              ) : (
                <div className="lg:col-span-5 bg-[#0F1F33] text-white p-8 flex flex-col justify-end">
                  <p className="text-xs text-[#8CC2FF] mb-2">{featured.category}</p>
                  <p className="font-display text-2xl font-bold leading-snug">
                    Featured Care Guide
                  </p>
                </div>
              )}

              <div
                className={`${
                  featured.image ? 'lg:col-span-5 lg:border-l' : 'lg:col-span-7'
                } border-[#DDE4EC] p-7 sm:p-9 flex flex-col justify-center gap-4`}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#556578]">
                  <span className="font-medium text-[#0B5CAD]">{featured.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.readTime}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F33] leading-tight">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#556578]">
                  {featured.excerpt}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openArticle(featured.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F1F33] hover:bg-[#182F4B] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rest.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-[#DDE4EC] rounded-lg overflow-hidden flex flex-col"
              >
                {article.image ? (
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    fallbackTitle={article.title}
                    wrapperClassName="w-full aspect-[16/10] border-b border-[#DDE4EC]"
                  />
                ) : (
                  <div className="px-6 sm:px-7 pt-6 sm:pt-7 pb-0">
                    <div className="h-[1px] w-12 bg-[#0B5CAD]" />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#556578] mb-2">
                      <span className="font-medium text-[#0B5CAD]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0F1F33] leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#556578] mt-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openArticle(article.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1F33] hover:text-[#0B5CAD] transition-colors w-fit cursor-pointer"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
