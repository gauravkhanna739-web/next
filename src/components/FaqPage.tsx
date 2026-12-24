import { useMemo, useState } from 'react';
import { ChevronDown, Phone, Search, X } from 'lucide-react';
import { BUSINESS, FAQS, FAQ_CATEGORIES, FaqItem } from '../data/siteData';

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqItem['category']>('All');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <main>
      {/* Header */}
      <section className="bg-white border-b border-[#DDE4EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#0B5CAD]">Frequently Asked Questions</p>
            <h1
              className="font-bold tracking-[-0.025em] leading-[1.1] text-[#0F1F33]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Straight answers on appliance repairs and home visits
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#556578]">
              Search by appliance or issue, or call us directly on{' '}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-[#0B5CAD] hover:underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>{' '}
              for quick troubleshooting help.
            </p>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Interactive category filter buttons */}
            <div
              role="tablist"
              aria-label="Filter FAQs by category"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF4FA] rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'bg-white text-[#0F1F33] shadow-xs'
                    : 'text-[#334155] hover:text-[#0F1F33]'
                }`}
              >
                All Topics
              </button>
              {FAQ_CATEGORIES.map((category) => (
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
                  {category}
                </button>
              ))}
            </div>

            {/* Search bar */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#556578] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                aria-label="Search FAQs"
                className="w-full h-11 pl-10 pr-9 bg-[#F7F9FB] border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] placeholder:text-[#8695A7] focus:bg-white focus:border-[#0B5CAD] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#556578] hover:text-[#0F1F33] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Accordion List */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <p className="text-xs text-[#556578] mb-4 tabular-nums">
              Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </p>

            {filteredFaqs.length === 0 ? (
              <div className="bg-white border border-[#DDE4EC] rounded-lg p-10 text-center space-y-3">
                <p className="text-lg font-bold text-[#0F1F33]">No matching questions found</p>
                <p className="text-sm text-[#556578]">
                  Try clearing your search term or call our technician directly for advice.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedCategory('All');
                    }}
                    className="px-4 py-2 border border-[#CBD5E1] rounded-md text-sm font-medium text-[#0F1F33] hover:bg-[#F7F9FB] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B5CAD] text-white text-sm font-semibold rounded-md hover:bg-[#08498B] tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-[#DDE4EC] rounded-lg divide-y divide-[#DDE4EC] px-6 sm:px-8">
                {filteredFaqs.map((faq) => {
                  const isOpen = openId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                        className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer"
                      >
                        <div className="space-y-1">
                          <p className="text-xs text-[#556578]">{faq.category}</p>
                          <p className="text-base sm:text-lg font-semibold text-[#0F1F33] leading-snug">
                            {faq.question}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-[#556578] shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0B5CAD]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-6 pr-8 text-sm sm:text-base leading-relaxed text-[#556578]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Side help box */}
          <aside className="lg:col-span-4">
            <div className="bg-[#0F1F33] text-white rounded-lg p-7 space-y-5 sticky top-24">
              <p className="text-xs font-medium text-[#8CC2FF]">Need Immediate Help?</p>
              <h2 className="text-2xl font-bold tracking-tight">
                Talk directly with a service technician
              </h2>
              <p className="text-sm leading-relaxed text-[#B9C7D8]">
                Describe your washing machine error code, fridge cooling problem, AC water leak, or microwave fault over a quick phone call.
              </p>
              <div className="pt-2 space-y-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <p className="text-xs text-[#9FB0C5] text-center">
                  {BUSINESS.hours}
                </p>
              </div>
              <div className="pt-4 border-t border-white/15 text-xs text-[#B9C7D8] space-y-1">
                <p className="font-semibold text-white">{BUSINESS.name}</p>
                <p>{BUSINESS.city}, {BUSINESS.state} {BUSINESS.pincode}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
