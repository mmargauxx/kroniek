import {
  ArrowUpRight,
  FacebookLogo,
  InstagramLogo,
} from '@phosphor-icons/react';
import { site } from '../data/site.js';

function getPhoneHref(contact) {
  if (contact?.phoneHref) return contact.phoneHref;
  const digits = (contact?.phoneDisplay || '+32 9 430 65 06').replace(/[^+\d]/g, '');
  return `tel:${digits}`;
}

function getSocialUrl(siteObj, platform) {
  const key = platform.toLowerCase();
  if (Array.isArray(siteObj?.contact?.socials)) {
    const match = siteObj.contact.socials.find(
      (item) => item?.label?.toLowerCase() === key && item?.href
    );
    if (match) return match.href;
  }
  const candidates = [
    siteObj?.contact?.[`${key}Url`],
    siteObj?.contact?.[key],
    siteObj?.brand?.[`${key}Url`],
    siteObj?.brand?.[key],
    siteObj?.social?.[key],
    siteObj?.socials?.[key],
  ];
  const found = candidates.find((v) => typeof v === 'string' && v.trim().length > 0);
  if (found) return found;
  return key === 'instagram'
    ? 'https://www.instagram.com/kroniekdeinze/'
    : 'https://www.facebook.com/kroniekdeinze/';
}

export default function Footer() {
  const { nav, contact, brand, keramiek } = site;
  const navItems = Array.isArray(nav) ? nav : [];
  const phoneHref = getPhoneHref(contact);
  const instagramUrl = getSocialUrl(site, 'instagram');
  const facebookUrl = getSocialUrl(site, 'facebook');
  const reserveUrl = brand?.reserveUrl || '#contact';
  const isExternalReserve = /^https?:\/\//i.test(reserveUrl);
  const shopUrl = keramiek?.ctaHref || brand?.shopUrl;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F3534] text-[#F6F1EA]">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Kolom 1: woordmerk en korte situering */}
          <div className="md:col-span-5 lg:col-span-5">
            <a
              href="#top"
              aria-label="De Kroniek — naar boven"
              className="kroniek-transition inline-block text-[#D1B182] hover:opacity-85"
            >
              <span
                className="logo-mask h-12 w-[100px] sm:h-14 sm:w-[117px]"
                aria-hidden="true"
              />
            </a>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-[#F6F1EA]/75">
              {brand?.tagline ||
                'Huiskamerrestaurant, maandelijkse zondagsbrunch en handgemaakt keramiek in Deinze.'}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Volg De Kroniek op Instagram"
                className="kroniek-transition inline-flex h-10 w-10 items-center justify-center border border-[var(--line-light)] text-[#F6F1EA]/85 hover:border-[#D1B182] hover:text-[#D1B182]"
              >
                <InstagramLogo size={18} weight="light" aria-hidden="true" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Volg De Kroniek op Facebook"
                className="kroniek-transition inline-flex h-10 w-10 items-center justify-center border border-[var(--line-light)] text-[#F6F1EA]/85 hover:border-[#D1B182] hover:text-[#D1B182]"
              >
                <FacebookLogo size={18} weight="light" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Kolom 2: navigatie + shop & reserveren */}
          <nav
            aria-label="Footernavigatie"
            className="md:col-span-3 lg:col-span-3"
          >
            <h2 className="font-display text-xl font-normal text-[#D1B182]">
              Ontdek
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F6F1EA]/80">
              {navItems.map((item) => (
                <li key={item.href || item.label}>
                  <a
                    href={item.href}
                    className="kroniek-transition hover:text-[#D1B182]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              {shopUrl && (
                <li>
                  <a
                    href={shopUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kroniek-transition inline-flex items-center gap-1 hover:text-[#D1B182]"
                  >
                    <span>Creatieve shop</span>
                    <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={reserveUrl}
                  target={isExternalReserve ? '_blank' : undefined}
                  rel={isExternalReserve ? 'noopener noreferrer' : undefined}
                  className="kroniek-transition inline-flex items-center gap-1 text-[#D1B182] hover:text-[#F6F1EA]"
                >
                  <span>Reserveren</span>
                  {isExternalReserve && (
                    <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                  )}
                </a>
              </li>
            </ul>
          </nav>

          {/* Kolom 3: adres en contact */}
          <div className="md:col-span-4 lg:col-span-4">
            <h2 className="font-display text-xl font-normal text-[#D1B182]">
              Contact
            </h2>
            <address className="mt-4 space-y-2.5 text-sm leading-relaxed not-italic text-[#F6F1EA]/80">
              {(contact?.addressLine1 || contact?.addressLine2) && (
                <p>
                  {contact?.mapsUrl ? (
                    <a
                      href={contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kroniek-transition hover:text-[#D1B182]"
                    >
                      {contact.addressLine1}
                      {contact.addressLine1 && contact.addressLine2 ? <br /> : null}
                      {contact.addressLine2}
                    </a>
                  ) : (
                    <>
                      {contact.addressLine1}
                      {contact.addressLine1 && contact.addressLine2 ? <br /> : null}
                      {contact.addressLine2}
                    </>
                  )}
                </p>
              )}
              {contact?.phoneDisplay && (
                <p>
                  <a
                    href={phoneHref}
                    className="kroniek-transition hover:text-[#D1B182]"
                  >
                    {contact.phoneDisplay}
                  </a>
                </p>
              )}
              {contact?.email && (
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="kroniek-transition hover:text-[#D1B182]"
                  >
                    {contact.email}
                  </a>
                </p>
              )}
            </address>
          </div>
        </div>

        {/* Onderste balk */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--line-light)] pt-6 text-xs text-[#F6F1EA]/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {currentYear} De Kroniek</span>
            {contact?.photoCredits && (
              <>
                <span aria-hidden="true">·</span>
                <span>{contact.photoCredits}</span>
              </>
            )}
          </div>
          <p>
            Website &amp; fotografie{' '}
            <a
              href="https://multilab.be"
              target="_blank"
              rel="noopener noreferrer"
              className="kroniek-transition text-[#F6F1EA]/85 underline decoration-[#D1B182]/40 underline-offset-4 hover:text-[#D1B182] hover:decoration-[#D1B182]"
            >
              MultiLab
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
