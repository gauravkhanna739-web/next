import { useEffect, useState } from 'react';
import { Check, Phone } from 'lucide-react';
import { BUSINESS, SERVICES, ServiceId } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { BookingSection } from './BookingSection';

interface ServicesPageProps {
  initialService?: ServiceId;
}

export function ServicesPage({ initialService }: ServicesPageProps) {
  const [filter, setFilter] = useState<'all' | ServiceId>(initialService || 'all');

  useEffect(() => {
    if (initialService) {
      setFilter(initialService);
    }
  }, [initialService]);

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((service) => service.id === filter);

  return (
    <main>
      {/* Page Header */}
      <section className="bg-white border-b border-[#DDE4EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#0B5CAD]">
              {BUSINESS.name} · Chikkamagaluru
            </p>
            <h1
              className="font-bold tracking-[-0.025em] leading-[1.1] text-[#0F1F33]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              Complete appliance repair & servicing checklist
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#556578]">
              We diagnose and repair washing machines, refrigerators, split and window air conditioners, and microwave ovens directly at your home. Call{' '}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-[#0B5CAD] hover:underline tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>{' '}
              to speak with a technician.
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter repair services"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF4FA] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#0F1F33] shadow-xs'
                  : 'text-[#334155] hover:text-[#0F1F33]'
              }`}
            >
              All Services
            </button>
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={filter === service.id}
                onClick={() => setFilter(service.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === service.id
                    ? 'bg-white text-[#0F1F33] shadow-xs'
                    : 'text-[#334155] hover:text-[#0F1F33]'
                }`}
              >
                {service.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Blocks */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-12">
        {visibleServices.map((service, idx) => {
          const reversed = idx % 2 === 1 && filter === 'all';
          return (
            <article
              key={service.id}
              id={service.id}
              className="bg-white border border-[#DDE4EC] rounded-lg overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    wrapperClassName="w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px] border-b lg:border-b-0 lg:border-[#DDE4EC]"
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                    reversed ? 'lg:order-1 lg:border-r' : 'lg:border-l'
                  } border-[#DDE4EC]`}
                >
                  <div className="space-y-4">
                    <p className="font-mono text-xs text-[#0B5CAD] tabular-nums">
                      {service.index}. {service.typicalVisit}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F33]">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-[#556578]">
                      {service.description}
                    </p>

                    <div className="text-xs text-[#334155] pt-2">
                      <span className="font-semibold text-[#0F1F33]">Models serviced: </span>
                      <span>{service.typesCovered.join(' · ')}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E6ECF2]">
                      <div>
                        <h3 className="text-sm font-bold text-[#0F1F33] mb-3">
                          Common faults we fix
                        </h3>
                        <ul className="space-y-2">
                          {service.commonIssues.map((issue) => (
                            <li
                              key={issue}
                              className="text-sm text-[#556578] leading-snug flex items-start gap-2"
                            >
                              <span className="text-[#0B5CAD] font-bold shrink-0">·</span>
                              <span>{issue}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-[#0F1F33] mb-3">
                          Repair & inspection steps
                        </h3>
                        <ul className="space-y-2">
                          {service.whatWeDo.map((task) => (
                            <li
                              key={task}
                              className="text-sm text-[#334155] leading-snug flex items-start gap-2"
                            >
                              <Check
                                className="w-4 h-4 text-[#0B5CAD] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{task}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E6ECF2] space-y-4">
                    <div className="text-xs text-[#556578] leading-relaxed">
                      <span className="font-semibold text-[#0F1F33]">Brands covered: </span>
                      <span>{service.brands.join(' · ')}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="text-xs text-[#556578]">
                        <p className="text-[#0F1F33] font-medium">{service.inspectionNote}</p>
                        <p className="mt-0.5">{service.warrantyNote}</p>
                      </div>
                      <a
                        href={BUSINESS.phoneHref}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Call {BUSINESS.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <BookingSection defaultService={filter === 'all' ? 'washing-machine' : filter} />
    </main>
  );
}
