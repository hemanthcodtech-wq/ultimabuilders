import { Phone, Mail, Clock, MessageCircle, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { COMPANY } from '../../data/siteData';

export default function FranchiseSupport() {
  return (
    <div className="max-w-5xl space-y-6">
      <div className="bg-[#12372A] text-[#FAF8F2] p-6 md:p-8 border border-[#C5A46D]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="font-nav text-[11px] uppercase tracking-[0.22em] text-[#C5A46D]">
            Partner Support Desk
          </p>
          <h1 className="font-nav text-2xl md:text-3xl font-bold mt-1">
            ULTIMA BUILDERS Franchise Support
          </h1>
          <p className="text-xs text-[#E8E0D2]/80 mt-2 max-w-xl leading-relaxed">
            Dedicated assistance for territory coordination, customer leads, builder allocation,
            quotations, and commission statements.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#09251B] border border-[#C5A46D]/40 text-xs text-[#C5A46D] shrink-0">
          <ShieldCheck className="w-4 h-4" />
          <span>Priority Partner Desk</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <a
          href={`tel:${COMPANY.phone}`}
          className="group bg-white border border-[#E5E7EB] p-6 hover:border-[#C5A46D] transition-colors flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-[#FAF8F2] border border-[#E5E7EB] text-[#12372A]">
              <Phone className="w-5 h-5 text-[#C5A46D]" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#12372A]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">
              Direct Phone
            </p>
            <p className="font-nav text-base font-bold text-[#12372A] mt-1">{COMPANY.phone}</p>
            <p className="text-xs text-[#64748B] mt-1">Tap to call partner support</p>
          </div>
        </a>

        <a
          href={`mailto:${COMPANY.email}`}
          className="group bg-white border border-[#E5E7EB] p-6 hover:border-[#C5A46D] transition-colors flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-[#FAF8F2] border border-[#E5E7EB] text-[#12372A]">
              <Mail className="w-5 h-5 text-[#C5A46D]" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#12372A]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">
              Partner Email
            </p>
            <p className="font-nav text-base font-bold text-[#12372A] mt-1 break-all">
              {COMPANY.email}
            </p>
            <p className="text-xs text-[#64748B] mt-1">Send documents or enquiries</p>
          </div>
        </a>

        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-white border border-[#E5E7EB] p-6 hover:border-[#C5A46D] transition-colors flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between">
            <div className="p-2.5 bg-[#FAF8F2] border border-[#E5E7EB] text-[#12372A]">
              <MessageCircle className="w-5 h-5 text-[#C5A46D]" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#12372A]" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#64748B] font-semibold">
              WhatsApp Desk
            </p>
            <p className="font-nav text-base font-bold text-[#12372A] mt-1">Quick Coordination</p>
            <p className="text-xs text-[#64748B] mt-1">Message our support team</p>
          </div>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-[#E5E7EB] p-6 space-y-3">
          <div className="flex items-center gap-2.5 text-[#12372A]">
            <Clock className="w-4 h-4 text-[#C5A46D]" />
            <h2 className="font-nav text-sm font-bold uppercase tracking-wider">Support Hours</h2>
          </div>
          <p className="text-sm font-semibold text-[#12372A]">Monday – Saturday, 9:30 AM – 6:30 PM</p>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Emails received outside business hours are prioritized on the next working day.
          </p>
        </div>

        <div className="bg-white border border-[#E5E7EB] p-6 space-y-3">
          <h2 className="font-nav text-sm font-bold uppercase tracking-wider text-[#12372A]">
            Common Support Topics
          </h2>
          <ul className="grid grid-cols-2 gap-2 text-xs text-[#252A28]/80">
            <li>• Customer Lead Assignment</li>
            <li>• Territory &amp; Builder Allocation</li>
            <li>• Quotation Clarifications</li>
            <li>• Commission Statements</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
