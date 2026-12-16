interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow && (
        <span className="inline-block rounded-full bg-orange/15 px-4 py-1.5 text-sm font-extrabold uppercase tracking-widest text-orange-dark mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-brown">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-brown-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
