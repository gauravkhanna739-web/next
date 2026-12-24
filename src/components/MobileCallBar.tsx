import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

interface MobileCallBarProps {
  onBookClick: () => void;
  onChatClick: () => void;
}

export function MobileCallBar({ onBookClick, onChatClick }: MobileCallBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white border-t border-[#DDE4EC] px-3 flex items-center gap-2 shadow-[0_-4px_16px_rgba(15,31,51,0.06)]">
      <a
        href={BUSINESS.phoneHref}
        className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 bg-[#0B5CAD] hover:bg-[#08498B] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call</span>
      </a>
      <button
        type="button"
        onClick={onChatClick}
        className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 bg-[#0F6E52] hover:bg-[#0B5741] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </button>
      <button
        type="button"
        onClick={onBookClick}
        className="h-10 px-3.5 inline-flex items-center justify-center gap-1.5 border border-[#CBD5E1] bg-[#F7F9FB] text-[#0F1F33] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Book</span>
      </button>
    </div>
  );
}
