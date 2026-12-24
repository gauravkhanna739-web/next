import { useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, SERVICES, ServiceId, getWhatsAppUrl } from '../data/siteData';

interface BookingSectionProps {
  defaultService?: ServiceId;
  id?: string;
}

interface SavedRequest {
  id: string;
  name: string;
  phone: string;
  service: string;
  area: string;
  note: string;
  submittedAt: string;
}

const STORAGE_KEY = 'nextgen_service_requests_v1';

export function BookingSection({ defaultService = 'washing-machine', id = 'book-service' }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceId>(defaultService);
  const [area, setArea] = useState(BUSINESS.serviceAreas[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedRequest | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter your name so our technician can address you.');
      return;
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    const serviceLabel = SERVICES.find((item) => item.id === service)?.title || 'Appliance Repair';
    const record: SavedRequest = {
      id: `NG-${Date.now().toString().slice(-5)}`,
      name: cleanedName,
      phone: digitsOnly.slice(-10),
      service: serviceLabel,
      area,
      note: note.trim(),
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as SavedRequest[];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota restrictions
    }

    setSubmitted(record);
    setName('');
    setPhone('');
    setNote('');
  };

  return (
    <section id={id} className="bg-white border-t border-[#DDE4EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Direct contact info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#0B5CAD] tracking-wide">
              Chikkamagaluru Doorstep Booking
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F1F33]">
              Schedule a technician visit today
            </h2>
            <p className="text-base leading-relaxed text-[#556578] max-w-md">
              For the fastest response, call us directly. You can also leave your number and appliance details here to save your callback request.
            </p>

            <div className="pt-4 border-t border-[#DDE4EC] space-y-5">
              <div>
                <p className="text-xs text-[#556578] mb-1">Direct Phone Number</p>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 text-2xl font-bold text-[#0F1F33] hover:text-[#0B5CAD] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 text-[#0B5CAD] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <p className="text-sm text-[#556578] mt-1">{BUSINESS.hours}</p>
              </div>

              <div>
                <p className="text-xs text-[#556578] mb-1">Service Address & Coverage</p>
                <p className="text-sm font-medium text-[#0F1F33]">{BUSINESS.name}</p>
                <p className="text-sm text-[#556578] mt-0.5">{BUSINESS.addressLine}</p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0F6E52] hover:bg-[#0B5741] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Validated callback request form */}
          <div className="lg:col-span-7 bg-[#F7F9FB] border border-[#DDE4EC] rounded-lg p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0B5CAD] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-bold text-[#0F1F33]">
                      Request noted locally
                    </h3>
                    <p className="text-sm text-[#556578] mt-1">
                      Reference {submitted.id} · {submitted.submittedAt}
                    </p>
                  </div>
                </div>

                <div className="border-t border-b border-[#DDE4EC] py-4 space-y-2 text-sm text-[#334155]">
                  <p>
                    <span className="text-[#556578]">Name:</span>{' '}
                    <span className="font-medium text-[#0F1F33]">{submitted.name}</span>
                  </p>
                  <p className="tabular-nums">
                    <span className="text-[#556578]">Phone:</span>{' '}
                    <span className="font-medium text-[#0F1F33]">{submitted.phone}</span>
                  </p>
                  <p>
                    <span className="text-[#556578]">Appliance:</span>{' '}
                    <span className="font-medium text-[#0F1F33]">{submitted.service}</span>
                  </p>
                  <p>
                    <span className="text-[#556578]">Area:</span>{' '}
                    <span className="font-medium text-[#0F1F33]">{submitted.area}, Chikkamagaluru</span>
                  </p>
                  {submitted.note && (
                    <p>
                      <span className="text-[#556578]">Problem noted:</span>{' '}
                      <span className="font-medium text-[#0F1F33]">{submitted.note}</span>
                    </p>
                  )}
                </div>

                <p className="text-sm text-[#556578]">
                  Need an immediate arrival slot? Call our technician directly on{' '}
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-[#0B5CAD] hover:underline tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>{' '}
                  and mention your appliance.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call {BUSINESS.phoneDisplay}</span>
                  </a>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${BUSINESS.name}, booking request ${submitted.id}\nName: ${submitted.name}\nPhone: ${submitted.phone}\nService: ${submitted.service}\nArea: ${submitted.area}, Chikkamagaluru${submitted.note ? `\nIssue: ${submitted.note}` : ''}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F6E52] hover:bg-[#0B5741] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-5 py-2.5 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FB] text-[#0F1F33] text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="text-xl font-bold text-[#0F1F33]">Request a callback</h3>
                  <p className="text-sm text-[#556578] mt-1">
                    Leave your details for a quick repair estimate in Chikkamagaluru.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="req-name" className="block text-sm font-medium text-[#0F1F33] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="req-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik Shetty"
                      required
                      className="w-full h-11 px-3.5 bg-white border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] placeholder:text-[#8695A7] focus:border-[#0B5CAD] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="req-phone" className="block text-sm font-medium text-[#0F1F33] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      id="req-phone"
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      required
                      className="w-full h-11 px-3.5 bg-white border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] placeholder:text-[#8695A7] focus:border-[#0B5CAD] transition-colors tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="req-service" className="block text-sm font-medium text-[#0F1F33] mb-1.5">
                      Appliance Type
                    </label>
                    <select
                      id="req-service"
                      value={service}
                      onChange={(e) => setService(e.target.value as ServiceId)}
                      className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] focus:border-[#0B5CAD] transition-colors"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="req-area" className="block text-sm font-medium text-[#0F1F33] mb-1.5">
                      Area in Chikkamagaluru
                    </label>
                    <select
                      id="req-area"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full h-11 px-3 bg-white border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] focus:border-[#0B5CAD] transition-colors"
                    >
                      {BUSINESS.serviceAreas.map((locality) => (
                        <option key={locality} value={locality}>
                          {locality}
                        </option>
                      ))}
                      <option value="Other Chikkamagaluru Area">Other Chikkamagaluru Area</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="req-note" className="block text-sm font-medium text-[#0F1F33] mb-1.5">
                    Brief Problem Description (Optional)
                  </label>
                  <textarea
                    id="req-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Example: Samsung front-load washer showing OE error and not draining."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] placeholder:text-[#8695A7] focus:border-[#0B5CAD] transition-colors resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#B42318]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#0F1F33] hover:bg-[#182F4B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Save Callback Request
                  </button>
                  <p className="text-xs text-[#556578]">
                    Urgent issue? Tap{' '}
                    <a
                      href={BUSINESS.phoneHref}
                      className="font-semibold text-[#0B5CAD] hover:underline tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>{' '}
                    to call now.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
