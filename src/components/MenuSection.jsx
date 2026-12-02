import { useRef, useState } from 'react';
import { ArrowUpRight, FilePdf } from '@phosphor-icons/react';
import ResponsiveImage from './ResponsiveImage.jsx';
import { site } from '../data/site.js';

export default function MenuSection() {
  const tabs = site.menus?.tabs || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  const handleTabKeyDown = (event, index) => {
    if (!tabs.length) return;

    let nextIndex = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="anne-kookt"
      className="scroll-mt-24 overflow-x-clip border-y border-[var(--line)] bg-[#EDE5DA]/65 py-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2 className="reveal font-display text-3xl font-normal leading-[1.08] tracking-[-0.015em] text-[#162E2D] sm:text-4xl lg:text-5xl">
              {site.menus?.title || 'Anne kookt'}
            </h2>

            {site.menus?.intro && (
              <p className="reveal reveal-delay-1 mt-5 max-w-[46ch] text-[15px] leading-[1.78] text-[#4A5E5D] sm:text-base">
                {site.menus.intro}
              </p>
            )}

            <div className="reveal reveal-delay-1 mt-8 grid grid-cols-12 items-end gap-3.5 sm:gap-4">
              <div className="group col-span-7 overflow-hidden border border-[var(--line)] bg-[#F6F1EA]">
                <div className="aspect-[4/3] overflow-hidden">
                  <ResponsiveImage
                    image={site.images?.anneKooktHoofd}
                    sizes="(min-width: 1024px) 24vw, 58vw"
                    className="kroniek-photo-zoom h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="group col-span-5 overflow-hidden border border-[var(--line)] bg-[#F6F1EA]">
                <div className="aspect-[3/4] overflow-hidden">
                  <ResponsiveImage
                    image={site.images?.anneKooktDetail}
                    sizes="(min-width: 1024px) 16vw, 40vw"
                    className="kroniek-photo-zoom h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {site.brand?.menuPdfUrl && (
              <div className="reveal reveal-delay-2 mt-7">
                <a
                  href={site.brand.menuPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kroniek-transition inline-flex items-center gap-2.5 border-b border-[#162E2D]/35 pb-1.5 text-sm font-medium text-[#162E2D] hover:border-[#9A7542] hover:text-[#164645]"
                >
                  <FilePdf size={18} weight="light" aria-hidden="true" />
                  <span>Volledige menukaart bekijken (PDF)</span>
                  <ArrowUpRight size={15} weight="light" aria-hidden="true" />
                </a>
              </div>
            )}

            {site.menus?.groupNote && (
              <p className="reveal reveal-delay-2 mt-6 border-t border-[var(--line)] pt-5 text-sm leading-relaxed text-[#4A5E5D]">
                {site.menus.groupNote}
              </p>
            )}
          </div>

          <div className="reveal reveal-delay-2 lg:col-span-7">
            <div className="border border-[var(--line)] bg-[#F6F1EA] p-6 sm:p-10 lg:p-12">
              {tabs.length > 0 && (
                <div
                  role="tablist"
                  aria-label="Kies een menu"
                  className="-mx-1 flex gap-x-6 overflow-x-auto border-b border-[var(--line)] px-1"
                >
                  {tabs.map((tab, index) => {
                    const isSelected = index === activeIndex;
                    const tabId = tab.id || `tab-${index}`;

                    return (
                      <button
                        key={tabId}
                        ref={(el) => {
                          tabRefs.current[index] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`menu-tab-${tabId}`}
                        aria-selected={isSelected}
                        aria-controls={`menu-panel-${tabId}`}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setActiveIndex(index)}
                        onKeyDown={(event) => handleTabKeyDown(event, index)}
                        className={`kroniek-transition -mb-px shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-3.5 text-left text-sm sm:text-[15px] ${
                          isSelected
                            ? 'border-[#164645] font-medium text-[#164645]'
                            : 'border-transparent text-[#4A5E5D] hover:text-[#162E2D]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {tabs.map((tab, index) => {
                const isSelected = index === activeIndex;
                const tabId = tab.id || `tab-${index}`;
                const courses = tab.courses || [];

                return (
                  <div
                    key={tabId}
                    role="tabpanel"
                    id={`menu-panel-${tabId}`}
                    aria-labelledby={`menu-tab-${tabId}`}
                    className={`pt-8 sm:pt-9 ${index > 0 ? 'menu-panel-divider' : ''} ${
                      isSelected ? '' : 'menu-panel-inactive'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div>
                        <h3 className="font-display text-2xl font-normal leading-tight text-[#162E2D] sm:text-3xl">
                          {tab.label}
                        </h3>
                        {(tab.subtitle || tab.period) && (
                          <p className="mt-1.5 text-sm leading-relaxed text-[#4A5E5D]">
                            {[tab.subtitle, tab.period]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                      </div>

                      {tab.price && (
                        <p className="shrink-0 font-display text-2xl font-normal text-[#164645] sm:text-right sm:text-3xl">
                          {tab.price}
                        </p>
                      )}
                    </div>

                    {tab.intro && (
                      <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[#4A5E5D]">
                        {tab.intro}
                      </p>
                    )}

                    {courses.length > 0 && (
                      <div className="mt-9">
                        {courses.map((course, courseIndex) => {
                          const dishes = Array.isArray(course)
                            ? course
                            : typeof course === 'string'
                              ? [course]
                              : [];

                          return (
                            <div key={courseIndex}>
                              {courseIndex > 0 && (
                                <div
                                  aria-hidden="true"
                                  className="ornament-rule my-6 text-[#9A7542]"
                                >
                                  <span className="font-display text-lg leading-none">
                                    §
                                  </span>
                                </div>
                              )}

                              <div className="space-y-3 text-center sm:px-3">
                                {dishes.map((dish, dishIndex) => (
                                  <p
                                    key={dishIndex}
                                    className="font-display text-xl leading-snug text-[#162E2D] sm:text-[1.42rem]"
                                  >
                                    {dish}
                                  </p>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-7 sm:flex-row sm:items-center">
                      <p className="text-sm text-[#4A5E5D]">
                        Zin om mee aan tafel te schuiven?
                      </p>
                      <a
                        href={site.brand?.reserveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="kroniek-transition inline-flex items-center gap-2.5 bg-[#164645] px-6 py-3 text-sm font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534]"
                      >
                        <span>Reserveer een tafel</span>
                        <ArrowUpRight size={16} weight="light" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
