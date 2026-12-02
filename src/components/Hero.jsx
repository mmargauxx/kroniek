import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import ResponsiveImage from './ResponsiveImage.jsx';
import { site } from '../data/site.js';

export default function Hero() {
  const facts = site.hero?.facts || [];

  return (
    <section
      aria-label="Welkom bij De Kroniek"
      className="relative flex min-h-[calc(100dvh-5rem)] flex-col justify-between overflow-x-clip bg-[#F6F1EA] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
    >
      <div className="mx-auto my-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-5">
            <img
              src="./logo-kroniek.svg"
              alt="De Kroniek"
              width="431"
              height="207"
              decoding="sync"
              className="hero-rise h-auto w-44 sm:w-52"
            />

            <h1 className="hero-rise-delay-1 mt-6 font-display text-4xl font-normal leading-[1.06] tracking-[-0.02em] text-[#162E2D] sm:mt-8 sm:text-5xl lg:text-[3.5rem]">
              {site.hero?.headline}
            </h1>

            <p className="hero-rise-delay-2 mt-5 max-w-[50ch] text-[15px] leading-relaxed text-[#4A5E5D] sm:mt-6 sm:text-base">
              {site.hero?.lead}
            </p>

            <div className="hero-rise-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-9">
              <a
                href={site.brand?.reserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kroniek-transition inline-flex items-center gap-2.5 bg-[#164645] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534]"
              >
                <span>{site.hero?.primaryCta || 'Reserveer een tafel'}</span>
                <ArrowUpRight size={16} weight="light" aria-hidden="true" />
              </a>

              <a
                href="#anne-kookt"
                className="kroniek-transition inline-flex items-center gap-2 border-b border-[#162E2D]/35 pb-1 text-sm font-medium text-[#162E2D] hover:border-[#9A7542] hover:text-[#164645]"
              >
                <span>{site.hero?.secondaryCta || 'Bekijk de kaart'}</span>
                <ArrowDown size={15} weight="light" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-rise-delay-2 lg:col-span-7">
            <div className="relative pb-3 pr-3 sm:pb-4 sm:pr-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-0 bottom-0 left-3 border border-[#9A7542]/45 sm:top-4 sm:left-4"
              />
              <div className="relative aspect-[4/3] overflow-hidden border border-[var(--line)] bg-[#EDE5DA] sm:aspect-[16/11] lg:aspect-[5/4]">
                <ResponsiveImage
                  image={site.images?.hero}
                  eager={true}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {facts.length > 0 && (
        <div className="hero-rise-delay-3 mx-auto mt-12 w-full max-w-7xl px-5 sm:mt-16 sm:px-8 lg:mt-20 lg:px-10">
          <dl className="grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-3 sm:gap-8 sm:pt-7">
            {facts.map((fact) => (
              <div key={fact.label} className="space-y-1">
                <dt className="text-xs font-medium tracking-[0.04em] text-[#7D5C2E]">
                  {fact.label}
                </dt>
                <dd className="text-sm leading-relaxed text-[#162E2D] sm:text-[15px]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
