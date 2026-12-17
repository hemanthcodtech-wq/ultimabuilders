export default function SectionHeader({
  label,
  title,
  italicTitle,
  description,
  dark = false,
  align = 'left',
}) {
  return (
    <div className={align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      {label && (
        <p className="font-nav text-xs uppercase tracking-[0.26em] text-[#C5A46D] mb-3">
          {label}
        </p>
      )}
      <h2
        className={`section-heading font-editorial font-medium ${
          dark ? 'text-[#FAF8F2]' : 'text-[#12372A]'
        }`}
      >
        {title}
        {italicTitle && (
          <span className={`block italic ${dark ? 'text-[#E8E0D2]' : 'text-[#12372A]/85'}`}>
            {italicTitle}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed ${
            dark ? 'text-[#E8E0D2]/80' : 'text-[#252A28]/80'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
