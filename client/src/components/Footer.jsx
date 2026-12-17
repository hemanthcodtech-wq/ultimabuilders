import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.png';
import { COMPANY } from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#09251B] text-[#FAF8F2] overflow-hidden border-t border-[#C5A46D]/30">
      {/* Oversized subtle ULTIMA wordmark in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden opacity-[0.04]"
      >
        <span className="font-editorial text-[22vw] leading-none tracking-[0.12em] font-semibold">
          ULTIMA
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center group">
              <img
                src={logo}
                alt="ULTIMA BUILDERS"
                className="h-16 w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-sm text-[#E8E0D2]/80 leading-relaxed max-w-sm">
              Connecting customers, franchise partners, and qualified builders through a structured
              construction and quality management network. 25 years of industry experience.
            </p>
            <p className="font-editorial italic text-lg text-[#C5A46D]">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-nav text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E8E0D2]/80">
              <li><Link to="/about" className="hover:text-[#C5A46D] transition-colors">About Us</Link></li>
              <li><Link to="/why-choose-us" className="hover:text-[#C5A46D] transition-colors">Why Choose Us</Link></li>
              <li><Link to="/services" className="hover:text-[#C5A46D] transition-colors">Construction Services</Link></li>
              <li><Link to="/packages" className="hover:text-[#C5A46D] transition-colors">Packages</Link></li>
              <li><Link to="/elevations" className="hover:text-[#C5A46D] transition-colors">Elevation Designs</Link></li>
              <li><Link to="/projects" className="hover:text-[#C5A46D] transition-colors">Our Projects</Link></li>
              <li><Link to="/cost-calculator" className="hover:text-[#C5A46D] transition-colors">Cost Calculator</Link></li>
            </ul>
          </div>

          {/* Partnerships */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-nav text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              Partnerships & Support
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E8E0D2]/80">
              <li><Link to="/franchise" className="hover:text-[#C5A46D] transition-colors">Franchise Opportunity</Link></li>
              <li><Link to="/franchise/apply" className="hover:text-[#C5A46D] transition-colors">Apply for Franchise</Link></li>
              <li><Link to="/builder-partnership" className="hover:text-[#C5A46D] transition-colors">Builder Partnership</Link></li>
              <li><Link to="/builder/register" className="hover:text-[#C5A46D] transition-colors">Builder Registration</Link></li>
              <li><Link to="/get-quote" className="hover:text-[#C5A46D] transition-colors">Get a Construction Quote</Link></li>
              <li><Link to="/faqs" className="hover:text-[#C5A46D] transition-colors">FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-[#C5A46D] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-nav text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-[#E8E0D2]/80">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <a href={`tel:${COMPANY.phone}`} className="hover:text-[#C5A46D]">{COMPANY.phone}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-[#C5A46D]">{COMPANY.email}</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" />
                <span>{COMPANY.locations}</span>
              </li>
            </ul>
            <Link
              to="/get-quote"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2.5 border border-[#C5A46D]/60 text-[#C5A46D] font-nav text-xs uppercase tracking-wider hover:bg-[#C5A46D] hover:text-[#09251B] transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Policy Links & Copyright */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-[#A7B5A5]">
          <p>© {year} ULTIMA BUILDERS. All rights reserved. Subject to applicable terms and conditions.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-[#C5A46D]">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-[#C5A46D]">Terms & Conditions</Link>
            <Link to="/warranty-policy" className="hover:text-[#C5A46D]">Warranty Policy</Link>
            <Link to="/delay-compensation-policy" className="hover:text-[#C5A46D]">Delay Compensation</Link>
            <Link to="/claims-request" className="hover:text-[#C5A46D]">Claims Request</Link>
            <Link to="/franchise-policy" className="hover:text-[#C5A46D]">Franchise Policy</Link>
            <Link to="/builder-policy" className="hover:text-[#C5A46D]">Builder Policy</Link>
            <Link to="/refund-policy" className="hover:text-[#C5A46D]">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
