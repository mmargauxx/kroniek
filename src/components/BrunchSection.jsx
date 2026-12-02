import { ArrowUpRight } from '@phosphor-icons/react';
import { site } from '../data/site.js';
import ResponsiveImage from './ResponsiveImage.jsx';

function normalizeStage(stage, index) {
  const number = String(index + 1).padStart(2, '0');
  if (typeof stage === 'string') {
    return { number, title: null, description: stage };
  }
  return {
    number: stage.number || stage.step || number,
    title: stage.title || stage.label || stage.heading || null,
    description: stage.description || stage.text || stage.detail || '',
  };
}

export default function BrunchSection() {
  const { brunch, brand, images } = site;
  const stages = Array.isArray(brunch?.stages)
    ? brunch.stages.map(normalizeStage)
    : [];
  const reserveUrl = brand?.reserveUrl || '#contact';
  const isExternalReserve = /^https?:\/\//i.test(reserveUrl);

  return (
    <section
      id="brunch"
      className="scroll-mt-24 bg-[#164645] py-20 text-[#F6F1EA] lg:py-32"
      aria-labelledby="brunch-titel"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Links: verzorgde foto met subtiel messing kaderdetail */}
          <div className="reveal lg:col-span-6">
            <div className="border border-[#D1B182]/30 p-2 sm:p-3">
              <div className="group overflow-hidden bg-[#0F3534]">
                <ResponsiveImage
                  image={images?.brunch}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="kroniek-photo-zoom aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Rechts: redactionele inhoud */}
          <div className="reveal reveal-delay-1 lg:col-span-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2
                id="brunch-titel"
                className="font-display text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#F6F1EA] sm:text-5xl"
              >
                {brunch?.title}
              </h2>
              {brunch?.price && (
                <p className="font-display text-2xl font-normal text-[#D1B182] sm:text-3xl">
                  {brunch.price}
                </p>
              )}
            </div>

            {brunch?.cadence && (
              <p className="mt-2.5 text-sm text-[#F6F1EA]/75 sm:text-base">
                {brunch.cadence}
              </p>
            )}

            {brunch?.intro && (
              <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#F6F1EA]/85">
                {brunch.intro}
              </p>
            )}

            {stages.length > 0 && (
              <ol className="mt-8 border-b border-[var(--line-light)]">
                {stages.map((stage) => (
                  <li
                    key={stage.number}
                    className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-t border-[var(--line-light)] py-4 sm:py-5"
                  >
                    <span className="font-display text-xl text-[#D1B182] sm:text-2xl">
                      {stage.number}
                    </span>
                    <div>
                      {stage.title && (
                        <h3 className="font-display text-xl font-medium text-[#F6F1EA] sm:text-[1.35rem]">
                          {stage.title}
                        </h3>
                      )}
                      {stage.description && (
                        <p
                          className={`text-sm leading-relaxed text-[#F6F1EA]/80 sm:text-[0.95rem] ${
                            stage.title ? 'mt-1' : ''
                          }`}
                        >
                          {stage.description}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-8 flex flex-col items-start gap-5">
              <a
                href={reserveUrl}
                target={isExternalReserve ? '_blank' : undefined}
                rel={isExternalReserve ? 'noopener noreferrer' : undefined}
                className="kroniek-transition inline-flex items-center gap-2.5 bg-[#D1B182] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#162E2D] hover:bg-[#DEC39B]"
              >
                <span>Reserveer voor de brunch</span>
                <ArrowUpRight size={17} weight="regular" aria-hidden="true" />
              </a>

              <div className="space-y-1.5 text-sm leading-relaxed">
                {brunch?.privateNote && (
                  <p className="text-[#F6F1EA]/80">{brunch.privateNote}</p>
                )}
                {brunch?.cancellationNote && (
                  <p className="text-xs leading-relaxed text-[#F6F1EA]/75">
                    {brunch.cancellationNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
