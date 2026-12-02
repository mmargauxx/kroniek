import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  Phone,
  WarningCircle,
} from '@phosphor-icons/react';
import { site } from '../data/site.js';
import ResponsiveImage from './ResponsiveImage.jsx';

const SUBJECT_OPTIONS = [
  'Algemene vraag',
  'Groepsdiner vanaf 8 pers.',
  'Privébrunch',
  'Keramiek op maat',
];

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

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

function normalizeHourRow(row) {
  if (typeof row === 'string') {
    return { day: row, hours: '' };
  }
  return {
    day: row.day || row.days || row.label || '',
    hours: row.hours || row.time || row.value || '',
  };
}

export default function FeestEnContactSection() {
  const { feest, contact, images } = site;
  const phoneHref = getPhoneHref(contact);
  const instagramUrl = getSocialUrl(site, 'instagram');
  const facebookUrl = getSocialUrl(site, 'facebook');

  const feestParagraphs = Array.isArray(feest?.text)
    ? feest.text
    : feest?.text
      ? [feest.text]
      : [];

  const hoursRows = Array.isArray(contact?.hours)
    ? contact.hours.map(normalizeHourRow)
    : [];

  const [formData, setFormData] = useState({
    naam: '',
    email: '',
    telefoon: '',
    onderwerp: SUBJECT_OPTIONS[0],
    bericht: '',
    botField: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.state !== 'idle') {
      setStatus({ state: 'idle', message: '' });
    }
  }

  function validate(values) {
    const nextErrors = {};
    if (!values.naam.trim()) {
      nextErrors.naam = 'Vul uw naam in.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Vul uw e-mailadres in.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Vul een geldig e-mailadres in.';
    }
    if (!values.bericht.trim()) {
      nextErrors.bericht = 'Schrijf kort uw vraag of aanvraag.';
    }
    return nextErrors;
  }

  function handleJumpToFeestForm() {
    setFormData((prev) => ({
      ...prev,
      onderwerp: 'Groepsdiner vanaf 8 pers.',
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        state: 'invalid',
        message: 'Controleer de aangeduide velden en probeer opnieuw.',
      });
      return;
    }

    setErrors({});
    setStatus({ state: 'submitting', message: 'Uw bericht wordt verstuurd…' });

    const payload = {
      'form-name': 'contact',
      'bot-field': formData.botField,
      naam: formData.naam.trim(),
      email: formData.email.trim(),
      telefoon: formData.telefoon.trim(),
      onderwerp: formData.onderwerp,
      bericht: formData.bericht.trim(),
    };

    const isLocalPreview =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname.endsWith('.local'));

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData(payload),
      });

      if (response.ok) {
        setStatus({
          state: 'success',
          message:
            'Bedankt voor uw bericht. We nemen zo spoedig mogelijk persoonlijk contact met u op.',
        });
        setFormData({
          naam: '',
          email: '',
          telefoon: '',
          onderwerp: SUBJECT_OPTIONS[0],
          bericht: '',
          botField: '',
        });
        return;
      }

      if (isLocalPreview) {
        setStatus({
          state: 'preview',
          message: `Voorvertoning: uw aanvraag (${formData.onderwerp}) is correct gevalideerd. Bij livegang wordt dit formulier rechtstreeks naar ${contact?.email || 'info@kroniekdeinze.be'} verstuurd.`,
        });
        setFormData({
          naam: '',
          email: '',
          telefoon: '',
          onderwerp: SUBJECT_OPTIONS[0],
          bericht: '',
          botField: '',
        });
        return;
      }

      throw new Error(`Formulierstatus ${response.status}`);
    } catch {
      if (isLocalPreview) {
        setStatus({
          state: 'preview',
          message: `Voorvertoning: uw aanvraag (${formData.onderwerp}) is correct gevalideerd. Bij livegang wordt dit formulier rechtstreeks naar ${contact?.email || 'info@kroniekdeinze.be'} verstuurd.`,
        });
        setFormData({
          naam: '',
          email: '',
          telefoon: '',
          onderwerp: SUBJECT_OPTIONS[0],
          bericht: '',
          botField: '',
        });
        return;
      }

      setStatus({
        state: 'error',
        message: `Het verzenden lukte even niet. Mail ons gerust rechtstreeks op ${contact?.email || 'info@kroniekdeinze.be'} of bel ${contact?.phoneDisplay || '+32 9 430 65 06'}.`,
      });
    }
  }

  return (
    <>
      {/* Deel A: Uw feest / groepen */}
      <section
        id="uw-feest"
        className="scroll-mt-24 border-t border-[var(--line)] bg-[#EDE5DA]/65 py-20 lg:py-28"
        aria-labelledby="feest-titel"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Links: tekst, verlofnota en actielinks */}
            <div className="reveal lg:col-span-7">
              <h2
                id="feest-titel"
                className="font-display text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#162E2D] sm:text-5xl"
              >
                {feest?.title}
              </h2>

              {feestParagraphs.length > 0 && (
                <div className="mt-6 max-w-[60ch] space-y-4 text-base leading-relaxed text-[#162E2D]/85">
                  {feestParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  {feest?.contactNote && (
                    <p className="text-[#4A5E5D]">{feest.contactNote}</p>
                  )}
                </div>
              )}

              {feest?.holidayNotice && (
                <div className="mt-7 max-w-[60ch] border-l-2 border-[#9A7542] bg-[#F6F1EA] px-4 py-3 text-sm leading-relaxed text-[#162E2D]/85">
                  {feest.holidayNotice}
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href="#contact-formulier"
                  onClick={handleJumpToFeestForm}
                  className="kroniek-transition inline-flex items-center gap-2.5 bg-[#164645] px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534]"
                >
                  <span>Vraag uw feest aan</span>
                  <ArrowRight size={16} weight="regular" aria-hidden="true" />
                </a>

                {contact?.email && (
                  <a
                    href={contact.emailHref || `mailto:${contact.email}`}
                    className="kroniek-transition inline-flex items-center gap-2 text-sm text-[#162E2D] underline decoration-[#9A7542]/50 underline-offset-4 hover:text-[#164645] hover:decoration-[#164645]"
                  >
                    <EnvelopeSimple size={17} weight="light" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                )}

                {contact?.phoneDisplay && (
                  <a
                    href={phoneHref}
                    className="kroniek-transition inline-flex items-center gap-2 text-sm text-[#162E2D] underline decoration-[#9A7542]/50 underline-offset-4 hover:text-[#164645] hover:decoration-[#164645]"
                  >
                    <Phone size={17} weight="light" aria-hidden="true" />
                    <span>{contact.phoneDisplay}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Rechts: portretfoto van het overdekte buitenterras */}
            <div className="reveal reveal-delay-1 lg:col-span-5">
              <div className="mx-auto max-w-md border border-[var(--line)] bg-[#F6F1EA]/70 p-2 sm:p-2.5 lg:ml-auto">
                <figure className="group overflow-hidden bg-[#EDE5DA]">
                  <ResponsiveImage
                    image={images?.terras}
                    sizes="(min-width: 1024px) 36vw, (min-width: 640px) 448px, 100vw"
                    className="kroniek-photo-zoom aspect-[3/4] w-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deel B: Contact & openingsuren + formulier */}
      <section
        id="contact"
        className="scroll-mt-24 border-t border-[var(--line)] bg-[#F6F1EA] py-20 lg:py-32"
        aria-labelledby="contact-titel"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
            {/* Links (5 kolommen): adres, telefoon, mail, openingsuren, socials */}
            <div className="reveal lg:col-span-5">
              <h2
                id="contact-titel"
                className="font-display text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#162E2D] sm:text-5xl"
              >
                {contact?.title}
              </h2>

              <address className="mt-7 space-y-4 not-italic text-[0.95rem] text-[#162E2D]">
                {(contact?.addressLine1 || contact?.addressLine2) && (
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={20}
                      weight="light"
                      className="mt-0.5 shrink-0 text-[#9A7542]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="leading-snug">
                        {contact?.addressLine1}
                        {contact?.addressLine1 && contact?.addressLine2 ? <br /> : null}
                        {contact?.addressLine2}
                      </p>
                      {contact?.mapsUrl && (
                        <a
                          href={contact.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="kroniek-transition mt-1 inline-flex items-center gap-1 text-sm text-[#164645] underline decoration-[#9A7542]/50 underline-offset-4 hover:text-[#0F3534] hover:decoration-[#0F3534]"
                        >
                          <span>Route op Google Maps</span>
                          <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {contact?.phoneDisplay && (
                  <div className="flex items-center gap-3">
                    <Phone
                      size={20}
                      weight="light"
                      className="shrink-0 text-[#9A7542]"
                      aria-hidden="true"
                    />
                    <a
                      href={phoneHref}
                      className="kroniek-transition hover:text-[#164645] hover:underline hover:underline-offset-4"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                )}

                {contact?.email && (
                  <div className="flex items-center gap-3">
                    <EnvelopeSimple
                      size={20}
                      weight="light"
                      className="shrink-0 text-[#9A7542]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${contact.email}`}
                      className="kroniek-transition hover:text-[#164645] hover:underline hover:underline-offset-4"
                    >
                      {contact.email}
                    </a>
                  </div>
                )}
              </address>

              {/* Openingsuren */}
              {hoursRows.length > 0 && (
                <div className="mt-10">
                  <h3 className="font-display text-2xl font-normal text-[#162E2D]">
                    Openingsuren
                  </h3>
                  <dl className="mt-4 border-b border-[var(--line)]">
                    {hoursRows.map((row, idx) => (
                      <div
                        key={row.day || idx}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-[var(--line)] py-2.5 text-sm"
                      >
                        <dt className="font-medium text-[#162E2D]">{row.day}</dt>
                        <dd className="text-left text-[#4A5E5D] tabular-nums sm:text-right">
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Sociale media */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Volg De Kroniek op Instagram"
                  className="kroniek-transition inline-flex items-center gap-2 border border-[var(--line)] px-4 py-2.5 text-sm text-[#162E2D] hover:border-[#164645] hover:bg-[#164645] hover:text-[#F6F1EA]"
                >
                  <InstagramLogo size={18} weight="light" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Volg De Kroniek op Facebook"
                  className="kroniek-transition inline-flex items-center gap-2 border border-[var(--line)] px-4 py-2.5 text-sm text-[#162E2D] hover:border-[#164645] hover:bg-[#164645] hover:text-[#F6F1EA]"
                >
                  <FacebookLogo size={18} weight="light" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* Rechts (7 kolommen): contact- en groepsaanvraagformulier */}
            <div className="reveal reveal-delay-1 lg:col-span-7">
              <div className="border border-[var(--line)] bg-[#EDE5DA]/40 p-6 sm:p-8 lg:p-10">
                <h3 className="font-display text-3xl font-normal text-[#162E2D]">
                  Stuur ons een bericht
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5E5D]">
                  Voor een vraag, groepsdiner vanaf 8 personen, privébrunch of keramiek
                  op maat.
                </p>

                <form
                  id="contact-formulier"
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-7 space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Laat dit veld leeg als u een mens bent:
                      <input
                        name="bot-field"
                        value={formData.botField}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            botField: e.target.value,
                          }))
                        }
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </label>
                  </p>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-naam"
                        className="mb-1.5 block text-sm font-medium text-[#162E2D]"
                      >
                        Naam <span className="text-[#7D5C2E]">*</span>
                      </label>
                      <input
                        id="contact-naam"
                        name="naam"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.naam}
                        onChange={handleChange}
                        aria-invalid={errors.naam ? 'true' : 'false'}
                        aria-describedby={errors.naam ? 'contact-naam-fout' : undefined}
                        className={`kroniek-transition w-full border bg-[#F6F1EA] px-3.5 py-2.5 text-[0.95rem] text-[#162E2D] placeholder:text-[#4A5E5D]/60 focus:border-[#164645] focus-visible:outline-2 focus-visible:outline-[#164645] focus-visible:outline-offset-0 ${
                          errors.naam ? 'border-[#9B3B2E]' : 'border-[#162E2D]/30'
                        }`}
                      />
                      {errors.naam && (
                        <p
                          id="contact-naam-fout"
                          className="mt-1.5 text-xs text-[#9B3B2E]"
                        >
                          {errors.naam}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-sm font-medium text-[#162E2D]"
                      >
                        E-mailadres <span className="text-[#7D5C2E]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'contact-email-fout' : undefined}
                        className={`kroniek-transition w-full border bg-[#F6F1EA] px-3.5 py-2.5 text-[0.95rem] text-[#162E2D] placeholder:text-[#4A5E5D]/60 focus:border-[#164645] focus-visible:outline-2 focus-visible:outline-[#164645] focus-visible:outline-offset-0 ${
                          errors.email ? 'border-[#9B3B2E]' : 'border-[#162E2D]/30'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-fout"
                          className="mt-1.5 text-xs text-[#9B3B2E]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-telefoon"
                        className="mb-1.5 block text-sm font-medium text-[#162E2D]"
                      >
                        Telefoon{' '}
                        <span className="font-normal text-[#4A5E5D]">(optioneel)</span>
                      </label>
                      <input
                        id="contact-telefoon"
                        name="telefoon"
                        type="tel"
                        autoComplete="tel"
                        value={formData.telefoon}
                        onChange={handleChange}
                        className="kroniek-transition w-full border border-[#162E2D]/30 bg-[#F6F1EA] px-3.5 py-2.5 text-[0.95rem] text-[#162E2D] placeholder:text-[#4A5E5D]/60 focus:border-[#164645] focus-visible:outline-2 focus-visible:outline-[#164645] focus-visible:outline-offset-0"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-onderwerp"
                        className="mb-1.5 block text-sm font-medium text-[#162E2D]"
                      >
                        Onderwerp
                      </label>
                      <select
                        id="contact-onderwerp"
                        name="onderwerp"
                        value={formData.onderwerp}
                        onChange={handleChange}
                        className="kroniek-transition w-full border border-[#162E2D]/30 bg-[#F6F1EA] px-3.5 py-2.5 text-[0.95rem] text-[#162E2D] focus:border-[#164645] focus-visible:outline-2 focus-visible:outline-[#164645] focus-visible:outline-offset-0"
                      >
                        {SUBJECT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-bericht"
                      className="mb-1.5 block text-sm font-medium text-[#162E2D]"
                    >
                      Bericht <span className="text-[#7D5C2E]">*</span>
                    </label>
                    <textarea
                      id="contact-bericht"
                      name="bericht"
                      rows={5}
                      required
                      value={formData.bericht}
                      onChange={handleChange}
                      aria-invalid={errors.bericht ? 'true' : 'false'}
                      aria-describedby={errors.bericht ? 'contact-bericht-fout' : undefined}
                      className={`kroniek-transition w-full resize-y border bg-[#F6F1EA] px-3.5 py-2.5 text-[0.95rem] text-[#162E2D] placeholder:text-[#4A5E5D]/60 focus:border-[#164645] focus-visible:outline-2 focus-visible:outline-[#164645] focus-visible:outline-offset-0 ${
                        errors.bericht ? 'border-[#9B3B2E]' : 'border-[#162E2D]/30'
                      }`}
                    />
                    {errors.bericht && (
                      <p
                        id="contact-bericht-fout"
                        className="mt-1.5 text-xs text-[#9B3B2E]"
                      >
                        {errors.bericht}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={status.state === 'submitting'}
                      className="kroniek-transition inline-flex cursor-pointer items-center gap-2.5 bg-[#164645] px-7 py-3.5 text-sm font-medium tracking-[0.02em] text-[#F6F1EA] hover:bg-[#0F3534] disabled:cursor-wait disabled:opacity-70"
                    >
                      <span>
                        {status.state === 'submitting' ? 'Versturen…' : 'Bericht versturen'}
                      </span>
                      <ArrowRight size={16} weight="regular" aria-hidden="true" />
                    </button>
                  </div>

                  <div
                    aria-live="polite"
                    role="status"
                    className="min-h-[1.25rem]"
                  >
                    {(status.state === 'success' || status.state === 'preview') && (
                      <div className="mt-2 flex items-start gap-2.5 border-l-2 border-[#164645] bg-[#F6F1EA] px-4 py-3 text-sm leading-relaxed text-[#162E2D]">
                        <CheckCircle
                          size={19}
                          weight="regular"
                          className="mt-0.5 shrink-0 text-[#164645]"
                          aria-hidden="true"
                        />
                        <p>{status.message}</p>
                      </div>
                    )}

                    {(status.state === 'invalid' || status.state === 'error') && (
                      <div className="mt-2 flex items-start gap-2.5 border-l-2 border-[#9B3B2E] bg-[#F6F1EA] px-4 py-3 text-sm leading-relaxed text-[#9B3B2E]">
                        <WarningCircle
                          size={19}
                          weight="regular"
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <p>{status.message}</p>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
