import ResponsiveImage from './ResponsiveImage.jsx';
import { site } from '../data/site.js';

export default function OverOnsSection() {
  const paragraphs = site.overOns?.paragraphs || [];
  const highlights = site.overOns?.highlights || [];

  return (
    <section
      id="over-ons"
      className="scroll-mt-24 overflow-x-clip bg-[#F6F1EA] py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="reveal font-display text-3xl font-normal leading-[1.08] tracking-[-0.015em] text-[#162E2D] sm:text-4xl lg:text-5xl">
              {site.overOns?.title}
            </h2>

            <div
              aria-hidden="true"
              className="reveal mt-6 h-px w-14 bg-[#9A7542]/70"
            />

            <div className="reveal reveal-delay-1 mt-7 max-w-[58ch] space-y-5 text-[15px] leading-[1.78] text-[#4A5E5D] sm:text-base">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="reveal group overflow-hidden border border-[var(--line)] bg-[#EDE5DA] lg:ml-10">
                <div className="aspect-[5/4] overflow-hidden">
                  <ResponsiveImage
                    image={site.images?.overOnsInterieur}
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="kroniek-photo-zoom h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="reveal reveal-delay-1 relative z-10 mt-5 w-[68%] bg-[#F6F1EA] sm:mt-6 sm:w-[48%] lg:-mt-28 lg:w-[44%] lg:p-2">
                <div className="group aspect-[3/4] overflow-hidden border border-[var(--line)] bg-[#EDE5DA]">
                  <ResponsiveImage
                    image={site.images?.overOnsDetail}
                    sizes="(min-width: 1024px) 24vw, 68vw"
                    className="kroniek-photo-zoom h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {highlights.length > 0 && (
          <div className="reveal reveal-delay-2 mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10 lg:mt-24">
            {highlights.map((item, index) => {
              const title =
                typeof item === 'string'
                  ? item
                  : item.title || item.label || item.heading;
              const text =
                typeof item === 'string'
                  ? null
                  : item.text || item.description || item.value;

              return (
                <div
                  key={title || index}
                  className="border-t border-[var(--line)] pt-5"
                >
                  {title && (
                    <h3 className="font-display text-2xl font-normal leading-snug text-[#162E2D]">
                      {title}
                    </h3>
                  )}
                  {text && (
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E5D] sm:text-[15px]">
                      {text}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
