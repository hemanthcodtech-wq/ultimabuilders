const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85';

export default function PageHero({ label, title, description, image = DEFAULT_HERO_IMAGE }) {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 bg-[#050522] text-[#F7F7F9] border-b border-[#C9A66B]/30 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050522]/85 via-[#050522]/65 to-[#050522]/40" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {label && (
          <p className="font-nav text-xs uppercase tracking-[0.28em] text-[#C9A66B] mb-4">
            {label}
          </p>
        )}
        <h1 className="section-heading font-editorial font-medium text-[#F7F7F9] max-w-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 text-base md:text-lg text-[#E8E0D2]/90 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
