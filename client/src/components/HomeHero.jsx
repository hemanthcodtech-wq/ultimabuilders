import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';

export default function HomeHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[index];

  return (
    <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#09251B] text-[#FAF8F2]">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <picture>
            <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
            <img
              src={slide.desktopImage}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#09251B]/75 via-[#09251B]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09251B]/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="font-nav text-xs md:text-sm uppercase tracking-[0.28em] text-[#C5A46D] mb-5">
              {slide.label}
            </p>
            <h1 className="hero-heading font-editorial font-medium text-[#FAF8F2] mb-6">
              <span className="block">{slide.headingLine1}</span>
              <span className="block italic text-[#E8E0D2]">{slide.headingLine2}</span>
            </h1>
            <p className="text-base md:text-lg text-[#E8E0D2]/90 max-w-xl leading-relaxed mb-9">
              {slide.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={slide.primaryCta.to}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#C5A46D] text-[#09251B] font-nav text-xs md:text-sm font-semibold uppercase tracking-wider hover:bg-[#b5935c] transition-colors"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={slide.secondaryCta.to}
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-[#FAF8F2]/40 text-[#FAF8F2] font-nav text-xs md:text-sm font-medium uppercase tracking-wider hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
              >
                <span>{slide.secondaryCta.label}</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-20 md:bottom-24 left-0 right-0 z-20 max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1 transition-all duration-500 ${
                i === index ? 'w-12 bg-[#C5A46D]' : 'w-5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous slide"
            className="p-2.5 border border-white/25 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="p-2.5 border border-white/25 hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
