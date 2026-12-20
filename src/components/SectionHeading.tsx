interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2';
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = 'h2',
  tone = 'light',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const alignClasses = align === 'center' ? 'mx-auto text-center' : 'text-left';

  const eyebrowClass = isDark ? 'text-champagne' : 'text-champagne-ink';
  const titleClass = isDark ? 'text-ivory' : 'text-espresso';
  const descClass = isDark ? 'text-ivory/85' : 'text-charcoal/90';

  const HeadingTag = as;
  const headingSizeClass =
    as === 'h1'
      ? 'text-[36px] sm:text-[44px] md:text-[52px] font-medium leading-[1.12]'
      : 'text-[28px] sm:text-[34px] md:text-[40px] font-medium leading-[1.16]';

  return (
    <div className={`max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <p className={`mb-3 font-sans text-[14px] font-medium tracking-[0.14em] uppercase ${eyebrowClass}`}>
          {eyebrow}
        </p>
      )}
      <HeadingTag className={`font-serif ${headingSizeClass} ${titleClass}`}>{title}</HeadingTag>
      {description && (
        <p
          className={`mt-4 font-sans text-[16px] leading-[1.7] md:text-[18px] ${
            align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          } ${descClass}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
