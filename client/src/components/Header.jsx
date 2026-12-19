import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';
import { COMPANY } from '../data/siteData';

const CONSTRUCTION_MENU = [
  { label: 'Construction Services', to: '/services', desc: 'Residential, villa, duplex & turnkey' },
  { label: 'Construction Packages', to: '/packages', desc: 'Essential, Premium, Luxury & Signature' },
  { label: 'Elevation Designs', to: '/elevations', desc: 'Modern & contemporary architectural facades' },
  { label: 'Cost Calculator', to: '/cost-calculator', desc: 'Plan your dream home with confidence' },
  { label: 'Quality Assurance', to: '/why-choose-us', desc: '10-year structural warranty & inspections' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const isTransparent = isHome && !scrolled && !megaOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#050522]/80 to-transparent text-[#F7F7F9]'
          : 'bg-[#050522]/95 backdrop-blur-md text-[#F7F7F9] border-b border-[#C9A66B]/30 shadow-lg'
      }`}
    >
      {/* Top Utility Bar */}
      <div className="hidden lg:block border-b border-white/15 text-xs font-nav text-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-[#C9A66B] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#C9A66B]" />
              <span>{COMPANY.phone}</span>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:text-[#C9A66B] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#C9A66B]" />
              <span>{COMPANY.email}</span>
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9A66B]" />
              <span>{COMPANY.locations}</span>
            </span>
          </div>
          <div className="flex items-center gap-5 uppercase tracking-wider text-[11px] font-medium">
            <Link to="/franchise/apply" className="hover:text-[#C9A66B] transition-colors">
              Franchise Enquiry
            </Link>
            <span className="opacity-30">|</span>
            <Link to="/builder/register" className="hover:text-[#C9A66B] transition-colors">
              Builder Registration
            </Link>
            <span className="opacity-30">|</span>
            <Link to="/login" className="text-[#C9A66B] hover:underline">
              Portal Login
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center group">
          <img
            src={logo}
            alt="ULTIMA BUILDERS"
            className="h-12 md:h-14 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <nav className="hidden xl:flex items-center gap-7 font-nav text-[13px] font-medium tracking-wide">
          <NavLinkItem to="/" label="Home" />
          <NavLinkItem to="/about" label="About Us" />

          {/* Construction Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((v) => !v)}
              className="flex items-center gap-1 py-2 hover:text-[#C9A66B] transition-colors"
            >
              <span>Construction</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full w-[540px] bg-[#F7F7F9] text-[#111133] border border-[#DDD8CE] shadow-xl p-6 grid grid-cols-2 gap-4"
                >
                  {CONSTRUCTION_MENU.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="group p-3 hover:bg-[#F0EEE8] transition-colors border border-transparent hover:border-[#DDD8CE]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-nav font-semibold text-sm group-hover:text-[#C9A66B] transition-colors">
                          {item.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C9A66B]" />
                      </div>
                      <p className="text-xs text-[#252A28]/70 mt-1">{item.desc}</p>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLinkItem to="/elevations" label="Elevations" />
          <NavLinkItem to="/projects" label="Projects" />
          <NavLinkItem to="/franchise" label="Franchise" />
          <NavLinkItem to="/builder-partnership" label="Builder Partnership" />
          <NavLinkItem to="/contact" label="Contact" />
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/get-quote"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A66B] text-[#050522] font-nav text-xs font-semibold uppercase tracking-wider hover:bg-[#b5935c] transition-colors"
          >
            Start Your Construction
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="xl:hidden p-2"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#050522] text-[#F7F7F9] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <img
                src={logo}
                alt="ULTIMA BUILDERS"
                className="h-14 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
              />
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2">
                <X className="w-7 h-7 text-[#C9A66B]" />
              </button>
            </div>

            <div className="my-8 flex flex-col gap-4 font-editorial text-3xl">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Construction Services', to: '/services' },
                { label: 'Construction Packages', to: '/packages' },
                { label: 'Elevation Designs', to: '/elevations' },
                { label: 'Cost Calculator', to: '/cost-calculator' },
                { label: 'Our Projects', to: '/projects' },
                { label: 'Franchise Opportunity', to: '/franchise' },
                { label: 'Builder Partnership', to: '/builder-partnership' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="hover:text-[#C9A66B] transition-colors border-b border-white/10 pb-2"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="space-y-3">
              <Link
                to="/get-quote"
                className="block w-full text-center py-3.5 bg-[#C9A66B] text-[#050522] font-nav text-sm font-semibold uppercase tracking-wider"
              >
                Start Your Construction
              </Link>
              <div className="flex justify-between text-xs text-[#A7B5A5] font-nav pt-2">
                <Link to="/franchise/apply">Franchise Apply</Link>
                <Link to="/builder/register">Builder Register</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function NavLinkItem({ to, label }) {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link to={to} className="relative py-2 group hover:text-[#C9A66B] transition-colors">
      <span>{label}</span>
      <span
        className={`absolute left-0 bottom-0 h-[1.5px] bg-[#C9A66B] transition-all duration-300 ${
          active ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      />
    </Link>
  );
}
