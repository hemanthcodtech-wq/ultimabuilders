import { Link } from 'react-router-dom';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050522]/95 backdrop-blur-md border-t border-[#C9A66B]/30 grid grid-cols-3 text-[#F7F7F9] font-nav text-[11px] uppercase tracking-wider">
      <a
        href={`tel:${COMPANY.phone}`}
        className="flex items-center justify-center gap-1.5 py-3.5 border-r border-white/10 active:bg-white/10"
      >
        <Phone className="w-3.5 h-3.5 text-[#C9A66B]" />
        <span>Call</span>
      </a>
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1.5 py-3.5 border-r border-white/10 active:bg-white/10"
      >
        <MessageCircle className="w-3.5 h-3.5 text-[#C9A66B]" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/get-quote"
        className="flex items-center justify-center gap-1.5 py-3.5 bg-[#C9A66B] text-[#050522] font-semibold"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>Get Quote</span>
      </Link>
    </div>
  );
}
