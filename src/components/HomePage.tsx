import { useState } from 'react';
import { ArrowRight, ChevronDown, MapPin, Phone } from 'lucide-react';
import {
  ASSURANCES,
  BLOG_ARTICLES,
  BUSINESS,
  FAQS,
  HERO_IMAGE,
  PROCESS_STEPS,
  PageRoute,
  SERVICES,
  ServiceId,
  TESTIMONIALS,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { BookingSection } from './BookingSection';

interface HomePageProps {
  onNavigate: (page: PageRoute, serviceId?: ServiceId, articleId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  const previewFaqs = FAQS.slice(0, 4);
  const featuredArticle = BLOG_ARTICLES[0];
  const secondaryArticles = BLOG_ARTICLES.slice(1, 3);

  return (
    <main>
      {/* Hero Section: Balanced 2-column split */}
      <section className="bg-white border-b border-[#DDE4EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#0B5CAD]">
                {BUSINESS.name}
              </p>

              <h1
                className="font-bold tracking-[-0.03em] leading-[1.08] text-[#0F1F33]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Reliable appliance repair at your doorstep in Chikkamagaluru
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#556578] max-w-xl">
                Experienced technicians for washing machines, refrigerators, air conditioners, and microwave ovens. Clear diagnostics and upfront quotes before repair begins.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm sm:text-base font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FB] text-[#0F1F33] text-sm sm:text-base font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Services</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-4 border-t border-[#E6ECF2] flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#556578]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0B5CAD] shrink-0" aria-hidden="true" />
                  <span>Chikkamagaluru, Karnataka</span>
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <span>{BUSINESS.hours}</span>
              </div>
            </div>

            {/* Right Hero Photography */}
            <div className="lg:col-span-6 flex">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                eager
                fallbackTitle="Next Gen Washing Machine Service Center"
                wrapperClassName="w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px] rounded-lg border border-[#DDE4EC]"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Service Assurance Strip directly below hero */}
        <div className="border-t border-[#DDE4EC] bg-[#F7F9FB]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DDE4EC]">
              {ASSURANCES.map((item) => (
                <div key={item.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <p className="font-display text-xl font-bold text-[#0F1F33] tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-[#334155] mt-1">{item.label}</p>
                  <p className="text-xs text-[#556578] mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#0B5CAD]">Our Repair Services</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1F33]">
              Four essential home appliances, serviced properly
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CAD] hover:text-[#08498B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore full checklist</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-white border border-[#DDE4EC] rounded-lg overflow-hidden flex flex-col"
            >
              <SafeImage
                src={service.image}
                alt={service.imageAlt}
                fallbackTitle={service.title}
                wrapperClassName="w-full aspect-[4/3] border-b border-[#DDE4EC]"
                className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <p className="font-mono text-xs text-[#556578] tabular-nums mb-2">
                  {service.index}. {service.shortTitle}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F1F33] tracking-tight">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#556578] mt-2.5 flex-1">
                  {service.tagline}
                </p>

                <p className="text-xs text-[#556578] mt-4 pt-4 border-t border-[#E6ECF2]">
                  {service.brands.slice(0, 6).join(' · ')} & more
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1F33] hover:text-[#0B5CAD] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>See repair details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#EEF4FA] hover:bg-[#0B5CAD] text-[#0B5CAD] hover:text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process & Service Areas Band */}
      <section className="bg-[#0F1F33] text-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-[#8CC2FF]">How Service Works</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Simple three-step repair without workshop hassle
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#B9C7D8]">
                Most washing machine, fridge, AC, and microwave issues are diagnosed and fixed right in your home during a single visit.
              </p>

              <div className="pt-4 border-t border-white/15">
                <p className="text-xs font-medium text-[#8CC2FF] mb-2.5">
                  Areas Covered in Chikkamagaluru
                </p>
                <p className="text-sm leading-relaxed text-[#D7E0EB]">
                  {BUSINESS.serviceAreas.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15 lg:border-t-0 lg:border-b-0">
              {PROCESS_STEPS.map((step) => (
                <div key={step.number} className="py-6 first:pt-0 lg:first:pt-1 last:pb-0 flex gap-6">
                  <span className="font-mono text-lg font-medium text-[#8CC2FF] tabular-nums shrink-0 pt-0.5">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#B9C7D8] mt-1.5">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Experiences */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-semibold text-[#0B5CAD]">Local Feedback</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1F33]">
            Trusted by households across Chikkamagaluru
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white border border-[#DDE4EC] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="text-xs text-[#556578]">{item.appliance}</p>
                <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                  “{item.quote}”
                </p>
              </div>
              <footer className="pt-4 border-t border-[#E6ECF2]">
                <p className="text-sm font-bold text-[#0F1F33]">{item.name}</p>
                <p className="text-xs text-[#556578] mt-0.5">{item.locality}</p>
                <p className="text-xs text-[#0B5CAD] mt-2">{item.resolution}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Blog & Care Guides Preview */}
      <section className="bg-white border-t border-b border-[#DDE4EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#0B5CAD]">Appliance Care Blog</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1F33]">
                Practical maintenance guides for longer appliance life
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CAD] hover:text-[#08498B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read all articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured editorial guide */}
            <article className="lg:col-span-7 bg-[#F7F9FB] border border-[#DDE4EC] rounded-lg overflow-hidden flex flex-col">
              {featuredArticle.image && (
                <SafeImage
                  src={featuredArticle.image}
                  alt={featuredArticle.imageAlt || featuredArticle.title}
                  fallbackTitle={featuredArticle.title}
                  wrapperClassName="w-full aspect-[16/9] border-b border-[#DDE4EC]"
                />
              )}
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#556578] mb-2">
                  <span>{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F1F33] leading-snug">
                  {featuredArticle.title}
                </h3>
                <p className="text-sm sm:text-base text-[#556578] mt-2.5 leading-relaxed flex-1">
                  {featuredArticle.excerpt}
                </p>
                <div className="pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('blog', undefined, featuredArticle.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CAD] hover:text-[#08498B] transition-colors cursor-pointer"
                  >
                    <span>Read full guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* Two stacked text-led guides */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {secondaryArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-[#F7F9FB] border border-[#DDE4EC] rounded-lg p-6 sm:p-7 flex flex-col flex-1 justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#556578] mb-2">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F1F33] leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#556578] mt-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('blog', undefined, article.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1F33] hover:text-[#0B5CAD] transition-colors cursor-pointer"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview Accordion */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold text-[#0B5CAD]">Common Questions</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0F1F33]">
              Quick answers before you book
            </h2>
            <p className="text-sm sm:text-base text-[#556578] leading-relaxed">
              Clear answers on doorstep visit charges, areas covered in Chikkamagaluru, and multi-brand spare parts.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5CAD] hover:text-[#08498B] transition-colors pt-1 cursor-pointer"
            >
              <span>View all FAQs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DDE4EC] border-t border-b border-[#DDE4EC]">
            {previewFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#0F1F33]">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#556578] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B5CAD]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#556578]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Callback & Direct Call Section */}
      <BookingSection />
    </main>
  );
}
