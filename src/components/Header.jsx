import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, List, X } from '@phosphor-icons/react';
import { site } from '../data/site.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        triggerRef.current?.focus();
        wasOpenRef.current = false;
      }
      return undefined;
    }

    wasOpenRef.current = true;
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const noticeText = site.notice?.text;
  const showNotice = Boolean(site.notice?.active && noticeText);
  const navItems = site.nav || [];

  return (
    <>
      <header className="sticky top-0 z-30 w-full">
        {showNotice && (
          <div className="bg-[#164645] text-[#F6F1EA]">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-xs leading-snug tracking-[0.01em] sm:text-[13px]">
              <p>{noticeText}</p>
              {site.notice?.ctaHref && site.notice?.ctaLabel && (
                <a
                  href={site.notice.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kroniek-transition inline-flex items-center gap-1 border-b border-[#D1B182]/75 pb-px text-[#F6F1EA] hover:border-[#F6F1EA]"
                >
                  <span>{site.notice.ctaLabel}</span>
                  <ArrowUpRight size={13} weight="light" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}

        <div
          className={`kroniek-transition border-b ${
            scrolled
              ? 'border-[var(--line)] bg-[#F6F1EA]/92 backdrop-blur-md'
              : 'border-transparent bg-[#F6F1EA]/0'
          }`}
        >
          <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8 lg:px-10">
            <a
              href="#top"
              aria-label="De Kroniek — naar boven"
              className="group inline-flex shrink-0 items-center py-1 text-[#164645] hover:text-[#0F3534] kroniek-transition"
            >
              <span
                className="logo-mask block h-9 w-[75px] sm:h-10 sm:w-[84px]"
                aria-hidden="true"
              />
            </a>

            <nav
              aria-label="Hoofdnavigatie"
              className="hidden lg:flex lg:items-center lg:gap-8"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="kroniek-transition relative py-1 text-[14px] font-normal tracking-[0.01em] text-[#162E2D]/85 hover:text-[#164645] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#9A7542] after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 motion-reduce:after:transition-none"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <a
                href={site.brand?.reserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kroniek-transition inline-flex items-center gap-2 bg-[#164645] px-4 py-2.5 text-[13px] font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534] sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span className="sm:hidden">Reserveren</span>
                <span className="hidden sm:inline">Reserveer een tafel</span>
                <ArrowUpRight size={15} weight="light" aria-hidden="true" />
              </a>

              <button
                ref={triggerRef}
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobiel-menu"
                aria-label={menuOpen ? 'Sluit navigatie' : 'Open navigatie'}
                className="kroniek-transition inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[#162E2D] hover:border-[#164645] hover:text-[#164645] lg:hidden"
              >
                {menuOpen ? (
                  <X size={21} weight="light" aria-hidden="true" />
                ) : (
                  <List size={21} weight="light" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        id="mobiel-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigatiemenu"
        aria-hidden={!menuOpen}
        className={`kroniek-transition fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#F6F1EA] px-6 py-6 lg:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              aria-label="De Kroniek — naar boven"
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex items-center text-[#164645]"
            >
              <span
                className="logo-mask block h-9 w-[75px]"
                aria-hidden="true"
              />
            </a>

            <button
              ref={closeRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
              aria-label="Sluit navigatie"
              className="kroniek-transition inline-flex h-10 w-10 items-center justify-center border border-[var(--line)] text-[#162E2D] hover:border-[#164645]"
            >
              <X size={21} weight="light" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobiele navigatie" className="mt-6">
            <ul className="divide-y divide-[var(--line)]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    className="kroniek-transition block py-4 font-display text-3xl font-normal text-[#162E2D] hover:text-[#164645]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-4 border-t border-[var(--line)] pt-6">
          <a
            href={site.brand?.reserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="kroniek-transition flex w-full items-center justify-center gap-2.5 bg-[#164645] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534]"
          >
            <span>Reserveer een tafel</span>
            <ArrowUpRight size={16} weight="light" aria-hidden="true" />
          </a>

          {(site.contact?.addressLine1 || site.contact?.phoneDisplay) && (
            <p className="text-center text-xs text-[#4A5E5D]">
              {[
                site.contact.addressLine1,
                site.contact.addressLine2,
                site.contact.phoneDisplay,
              ]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
