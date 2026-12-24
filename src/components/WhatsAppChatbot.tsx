import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { BUSINESS, FAQS, SERVICES, ServiceId, getWhatsAppUrl } from '../data/siteData';

interface WhatsAppChatbotProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

type ChatStep = 'start' | 'issue' | 'area' | 'ready';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  whatsappText?: string;
}

const QUICK_AREAS = [
  'IG Road',
  'Vijayapura',
  'Basavanahalli',
  'Hiremagalur',
  'Kalyana Nagar',
  'Other Area',
];

const SERVICE_ISSUES: Record<ServiceId, string[]> = {
  'washing-machine': [
    'Not spinning or draining',
    'Heavy noise or vibration',
    'Water leaking',
    'Error code / no power',
  ],
  refrigerator: [
    'Not cooling at all',
    'Freezer cold, fridge warm',
    'Ice buildup or water leak',
    'Compressor / door seal issue',
  ],
  'air-conditioner': [
    'Not cooling properly',
    'Water dripping indoors',
    'Foam-jet servicing needed',
    'Gas check / install',
  ],
  'microwave-oven': [
    'Light on, food stays cold',
    'Sparks or burning smell',
    'Buttons not responding',
    'Turntable / door fault',
  ],
};

function nowLabel(): string {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Welcome to ${BUSINESS.name}. Which appliance needs repair or service in Chikkamagaluru?`,
      timestamp: nowLabel(),
    },
  ];
}

function getHelpfulReplyForQuery(input: string): { text: string; whatsappText: string } {
  const q = input.toLowerCase();

  if (q.includes('price') || q.includes('cost') || q.includes('charge') || q.includes('rate')) {
    return {
      text: 'Our technician inspects the appliance on-site first and shares a clear upfront quote before any repair begins. No hidden charges. Tap below to share your appliance model on WhatsApp for guidance.',
      whatsappText: `Hello ${BUSINESS.name}, I would like to know the inspection/repair estimate for: ${input}`,
    };
  }
  if (q.includes('hour') || q.includes('time') || q.includes('open') || q.includes('sunday')) {
    return {
      text: `We are open ${BUSINESS.hours} across Chikkamagaluru. Same-day doorstep slots are usually available.`,
      whatsappText: `Hello ${BUSINESS.name}, I want to check today's available slot. My query: ${input}`,
    };
  }
  if (q.includes('area') || q.includes('location') || q.includes('address') || q.includes('where')) {
    return {
      text: `We cover ${BUSINESS.serviceAreas.slice(0, 6).join(', ')}, and nearby Chikkamagaluru neighborhoods right at your doorstep.`,
      whatsappText: `Hello ${BUSINESS.name}, do you provide doorstep service in my area? ${input}`,
    };
  }

  // Try matching FAQ items for instant grounded help
  const faqMatch = FAQS.find((item) => {
    const words = q.split(/\s+/).filter((w) => w.length > 3);
    return words.some(
      (word) =>
        item.question.toLowerCase().includes(word) ||
        item.answer.toLowerCase().includes(word)
    );
  });

  if (faqMatch) {
    return {
      text: faqMatch.answer,
      whatsappText: `Hello ${BUSINESS.name}, I have a service request: ${input}`,
    };
  }

  return {
    text: 'Thanks for sharing the details. Tap "Continue on WhatsApp" below to send this message straight to our technician on 6362915596, or choose an appliance above for a quick guided booking.',
    whatsappText: `Hello ${BUSINESS.name}, I need help in Chikkamagaluru: ${input}`,
  };
}

export function WhatsAppChatbot({ isOpen, onOpenChange }: WhatsAppChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => buildInitialMessages());
  const [step, setStep] = useState<ChatStep>('start');
  const [selectedService, setSelectedService] = useState<ServiceId | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<string>('');
  const [selectedArea, setSelectedArea] = useState<string>('');
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const appendMessages = (...newItems: ChatMessage[]) => {
    setMessages((prev) => [...prev, ...newItems]);
  };

  const resetChat = () => {
    setMessages(buildInitialMessages());
    setStep('start');
    setSelectedService(null);
    setSelectedIssue('');
    setSelectedArea('');
    setDraft('');
  };

  const handleSelectService = (serviceId: ServiceId) => {
    const svc = SERVICES.find((s) => s.id === serviceId);
    if (!svc) return;
    setSelectedService(serviceId);
    setStep('issue');
    appendMessages(
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: svc.shortTitle,
        timestamp: nowLabel(),
      },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: `Got it — ${svc.title}. What issue are you noticing?`,
        timestamp: nowLabel(),
      }
    );
  };

  const handleSelectIssue = (issue: string) => {
    setSelectedIssue(issue);
    setStep('area');
    appendMessages(
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: issue,
        timestamp: nowLabel(),
      },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: 'Which area in Chikkamagaluru do you need the doorstep visit?',
        timestamp: nowLabel(),
      }
    );
  };

  const handleSelectArea = (area: string) => {
    setSelectedArea(area);
    setStep('ready');
    const svcTitle =
      SERVICES.find((s) => s.id === selectedService)?.title || 'Appliance Repair';
    const summaryMessage = `Hello ${BUSINESS.name}, I would like to book ${svcTitle}.\nIssue: ${selectedIssue}\nArea: ${area}, Chikkamagaluru\nPlease share available time slot.`;

    appendMessages(
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: area,
        timestamp: nowLabel(),
      },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: `Your WhatsApp message is ready for ${svcTitle} (${selectedIssue}) in ${area}. Tap below to send it directly to ${BUSINESS.phoneDisplay}.`,
        timestamp: nowLabel(),
        whatsappText: summaryMessage,
      }
    );
  };

  const handleInfoShortcut = (topic: 'hours' | 'areas') => {
    if (topic === 'hours') {
      appendMessages(
        {
          id: `u-${Date.now()}`,
          sender: 'user',
          text: 'Working hours & booking',
          timestamp: nowLabel(),
        },
        {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          text: `We are open ${BUSINESS.hours}. Upfront quote shared after on-site inspection. Call ${BUSINESS.phoneDisplay} or start a WhatsApp chat anytime.`,
          timestamp: nowLabel(),
          whatsappText: `Hello ${BUSINESS.name}, I would like to check today's service availability in Chikkamagaluru.`,
        }
      );
      return;
    }

    appendMessages(
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: 'Areas covered',
        timestamp: nowLabel(),
      },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: `We cover ${BUSINESS.serviceAreas.join(', ')}, and nearby Chikkamagaluru localities.`,
        timestamp: nowLabel(),
        whatsappText: `Hello ${BUSINESS.name}, I want to check doorstep service availability in my Chikkamagaluru area.`,
      }
    );
  };

  const handleSendText = (event: React.FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');

    const reply = getHelpfulReplyForQuery(text);
    appendMessages(
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text,
        timestamp: nowLabel(),
      },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: reply.text,
        timestamp: nowLabel(),
        whatsappText: reply.whatsappText,
      }
    );
  };

  const activeSummary =
    selectedService && selectedIssue
      ? `Hello ${BUSINESS.name}, I need ${
          SERVICES.find((s) => s.id === selectedService)?.title || 'appliance repair'
        } in ${selectedArea || 'Chikkamagaluru'}. Issue: ${selectedIssue}.`
      : undefined;

  return (
    <>
      {/* Desktop Floating Trigger Button (hidden on mobile because MobileCallBar integrates WhatsApp cleanly) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open WhatsApp chat assistant"
          className="hidden md:inline-flex fixed bottom-6 right-6 z-50 items-center gap-2.5 h-13 px-5 bg-[#0F6E52] hover:bg-[#0B5741] text-white text-sm font-semibold rounded-full shadow-[0_8px_24px_rgba(15,31,51,0.18)] transition-colors whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>WhatsApp Chat</span>
        </button>
      )}

      {/* Expandable WhatsApp Chatbot Panel */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp Chat Assistant"
          className="fixed bottom-16 md:bottom-6 right-3 left-3 md:left-auto md:right-6 z-50 md:w-[376px] max-h-[72vh] md:max-h-[580px] flex flex-col bg-white border border-[#CBD5E1] rounded-xl shadow-[0_18px_44px_rgba(15,31,51,0.22)] overflow-hidden"
        >
          {/* Chat Header */}
          <div className="bg-[#0F6E52] text-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="font-display text-sm font-bold truncate">
                {BUSINESS.shortName} · WhatsApp
              </h2>
              <p className="text-xs text-[#D7F0E6] tabular-nums">
                {BUSINESS.phoneDisplay} · {BUSINESS.city}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                title="Restart chat"
                aria-label="Restart chat"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#D7F0E6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close WhatsApp chat"
                className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#D7F0E6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto bg-[#F0F4F3] p-4 space-y-3">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-[#D9F2E6] text-[#0F1F33] border border-[#BFE3D2]'
                        : 'bg-white text-[#0F1F33] border border-[#DDE4EC]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.whatsappText && (
                      <div className="mt-3 pt-2.5 border-t border-[#E6ECF2] flex flex-wrap gap-2">
                        <a
                          href={getWhatsAppUrl(msg.whatsappText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0F6E52] hover:bg-[#0B5741] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                        </a>
                        <a
                          href={BUSINESS.phoneHref}
                          className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#CBD5E1] bg-white hover:bg-[#F7F9FB] text-[#0F1F33] text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 shrink-0 text-[#0B5CAD]" aria-hidden="true" />
                          <span>Call Now</span>
                        </a>
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] text-[#64748B] mt-1 px-1 tabular-nums">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Interactive Quick Replies based on current step */}
            {step === 'start' && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SERVICES.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => handleSelectService(svc.id)}
                    className="px-3 py-2 bg-white hover:bg-[#0F6E52] hover:text-white hover:border-[#0F6E52] border border-[#CBD5E1] text-[#0F1F33] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {svc.shortTitle}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleInfoShortcut('hours')}
                  className="px-3 py-2 bg-white hover:bg-[#EEF4FA] border border-[#CBD5E1] text-[#334155] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Working Hours
                </button>
                <button
                  type="button"
                  onClick={() => handleInfoShortcut('areas')}
                  className="px-3 py-2 bg-white hover:bg-[#EEF4FA] border border-[#CBD5E1] text-[#334155] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Areas Covered
                </button>
              </div>
            )}

            {step === 'issue' && selectedService && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SERVICE_ISSUES[selectedService].map((issue) => (
                  <button
                    key={issue}
                    type="button"
                    onClick={() => handleSelectIssue(issue)}
                    className="px-3 py-2 bg-white hover:bg-[#0F6E52] hover:text-white hover:border-[#0F6E52] border border-[#CBD5E1] text-[#0F1F33] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {issue}
                  </button>
                ))}
              </div>
            )}

            {step === 'area' && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => handleSelectArea(area)}
                    className="px-3 py-2 bg-white hover:bg-[#0F6E52] hover:text-white hover:border-[#0F6E52] border border-[#CBD5E1] text-[#0F1F33] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {area}
                  </button>
                ))}
              </div>
            )}

            {step === 'ready' && (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={resetChat}
                  className="px-3 py-2 bg-white hover:bg-[#EEF4FA] border border-[#CBD5E1] text-[#334155] text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book Another Appliance
                </button>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Direct WhatsApp Shortcut + Input */}
          <div className="bg-white border-t border-[#DDE4EC] p-3 space-y-2 shrink-0">
            <form onSubmit={handleSendText} className="flex items-center gap-2">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type your appliance question..."
                aria-label="Type your appliance question"
                className="flex-1 h-10 px-3 bg-[#F7F9FB] border border-[#CBD5E1] rounded-md text-sm text-[#0F1F33] placeholder:text-[#8695A7] focus:bg-white focus:border-[#0F6E52] transition-colors"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-10 h-10 inline-flex items-center justify-center bg-[#0F6E52] hover:bg-[#0B5741] text-white rounded-md transition-colors shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            <div className="flex items-center justify-between text-[11px] text-[#556578] px-0.5">
              <span>Guided chat · Instant replies</span>
              <a
                href={getWhatsAppUrl(activeSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F6E52] hover:underline inline-flex items-center gap-1"
              >
                <span>Open WhatsApp directly</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
