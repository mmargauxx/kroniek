import { ArrowUpRight } from '@phosphor-icons/react';
import { site } from '../data/site.js';
import ResponsiveImage from './ResponsiveImage.jsx';

function normalizeOffering(item) {
  if (typeof item === 'string') {
    return { title: item, description: null };
  }
  return {
    title: item.title || item.label || item.name || '',
    description: item.description || item.text || null,
  };
}

export default function KeramiekSection() {
  const { keramiek, images } = site;
  const offerings = Array.isArray(keramiek?.offerings)
    ? keramiek.offerings.map(normalizeOffering)
    : [];
  const descriptions = Array.isArray(keramiek?.description)
    ? keramiek.description
    : keramiek?.description
      ? [keramiek.description]
      : [];

  return (
    <section
      id="keramiek"
      className="scroll-mt-24 bg-[#F6F1EA] py-20 lg:py-32"
      aria-labelledby="keramiek-titel"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Links: verhaal, quote van Anne en 4 pijlers */}
          <div className="reveal lg:col-span-5">
            <h2
              id="keramiek-titel"
              className="font-display text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#162E2D] sm:text-5xl"
            >
              {keramiek?.title}
            </h2>

            {keramiek?.quote && (
              <blockquote className="mt-7 border-l-2 border-[#9A7542] pl-5">
                <p className="font-display text-2xl leading-snug italic text-[#164645] sm:text-[1.7rem]">
                  “{keramiek.quote}”
                </p>
                {keramiek?.quoteAuthor && (
                  <footer className="mt-2.5 text-sm text-[#4A5E5D]">
                    — {keramiek.quoteAuthor}
                  </footer>
                )}
              </blockquote>
            )}

            {descriptions.length > 0 && (
              <div className="mt-7 space-y-4 text-base leading-relaxed text-[#162E2D]/85">
                {descriptions.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}

            {offerings.length > 0 && (
              <ul className="mt-9 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                {offerings.map((item, idx) => (
                  <li
                    key={item.title || idx}
                    className="border-t border-[var(--line)] pt-3.5"
                  >
                    <p className="font-display text-xl font-medium text-[#162E2D]">
                      {item.title}
                    </p>
                    {item.description && (
                      <p className="mt-1 text-sm leading-relaxed text-[#4A5E5D]">
                        {item.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {keramiek?.ctaHref && (
              <div className="mt-9">
                <a
                  href={keramiek.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kroniek-transition inline-flex items-center gap-2.5 bg-[#164645] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534]"
                >
                  <span>{keramiek.ctaLabel || 'Ontdek de creatieve shop'}</span>
                  <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Rechts: asymmetrisch tweeluik van portret in atelier en keramiekstilleven */}
          <div className="reveal reveal-delay-1 lg:col-span-7">
            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:gap-6">
              <figure className="group overflow-hidden bg-[#EDE5DA]">
                <ResponsiveImage
                  image={images?.keramiekAtelier}
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 46vw, 100vw"
                  className="kroniek-photo-zoom aspect-[3/4] w-full object-cover"
                />
              </figure>
              <figure className="group overflow-hidden bg-[#EDE5DA] sm:mt-12">
                <ResponsiveImage
                  image={images?.keramiekStilleven}
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 46vw, 100vw"
                  className="kroniek-photo-zoom aspect-[3/4] w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
