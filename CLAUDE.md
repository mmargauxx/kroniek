# De Kroniek — Projectdocumentatie

Laatst bijgewerkt: 2 december 2026

## Overzicht

Website voor **De Kroniek** (Anne & Karsten), huiskamerrestaurant, maandelijkse zondagsbrunch en keramiekatelier in een jaren 30-villa aan de Oudenaardsesteenweg 131 in Deinze (`kroniekdeinze.be`).

Deze repo bevat het nieuwe ontwerp en de eerste opbouw volgens de MultiLab-checklist, met alle teksten, menuvoorbeelden en fotoselectie gebundeld in één centraal databestand (`src/data/site.js`).

## Stack en beslissingen (2 december 2026)

- **Framework & styling:** Vite 6 + React 19 + Tailwind CSS v4 (`.jsx`, geen TypeScript).
- **Statische prerender:** `npm run build` draait client-build, SSR-build (`src/entry-server.jsx`) en `scripts/prerender.mjs`, zodat de volledige HTML zonder JavaScript leesbaar en indexeerbaar is.
- **Hosting:** Netlify (`netlify.toml`), inclusief basis-beveiligingsheaders (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`).
- **Fonts:** 100% self-hosted via `@fontsource/cormorant-garamond` en `@fontsource/plus-jakarta-sans` — nul externe Google Fonts-requests.
- **Iconen:** `@phosphor-icons/react`.
- **Beelden:** 9 geselecteerde foto's (originelen niet in git) geconverteerd met `sips` + `cwebp` (kwaliteit 82) naar responsieve WebP-varianten (`600`, `900`, `1400`, `2000` px — nooit opgeschaald) in `public/images/`, aangestuurd via `src/components/ResponsiveImage.jsx` met `srcSet`, `sizes`, `width`, `height` en `objectPosition`.
- **Inhoudsbeheer (huidige fase):** Alle teksten, openingsuren, meldingen, menu's en beeldmetadata staan in `src/data/site.js`. Nog geen Decap CMS of Brevo gekoppeld zolang scope en offerte niet definitief zijn.
- **Externe diensten:**
  - Tafelreservaties: Restomanager (`book.restomanager.net`).
  - Menukaart-PDF, creatieve webshop (keramiek & kunst) en kerst takeaway: linken voorlopig door naar de bestaande WordPress/WooCommerce-URL's op `kroniekdeinze.be`.
- **Analytics & cookies:** Geen tracking geladen in deze fase, dus geen cookiebanner vereist.
- **Footercredits:** Altijd `Website & fotografie MultiLab` met link naar `https://multilab.be` (aangevuld met fotocredits voor Studio Germaine, Louis Bruyneel & Bretel zolang hun beelden op de site staan).

## Mapstructuur

- `public/images/` — geoptimaliseerde WebP-bestanden (`<key>-<breedte>.webp`).
- `public/logo-kroniek-mask.svg` — SVG-masker zodat het logo `currentColor` volgt.
- `src/data/site.js` — alle site-inhoud, navigatie, menu's, openingsuren en beeldmetadata.
- `src/components/ResponsiveImage.jsx` — afbeeldingcomponent met `srcSet`, `sizes`, lazy/eager en `objectPosition`.
- `src/index.css` — kleurtokens, typografie, bewegingscurve, scroll-reveals en `prefers-reduced-motion`.
- `STIJLGIDS.md` — visuele richtlijnen, kleur- en typografietokens en bewegingsregels.

## Commando's

- `npm run dev` — lokale ontwikkelserver.
- `npm run build` — productiebuild + SSR-prerender naar `dist/`.
- `npm run preview` — lokale voorvertoning van `dist/`.

## Openstaande beslispunten voor de klant

1. **CMS voor eigen aanpassingen:** Wil Anne de wekelijkse *Lunch – to share*, de seizoenskaart, verlofmeldingen of brunchdata zelf aanpassen via Decap CMS, of laat ze wijzigingen via MultiLab verlopen?
2. **Creatieve webshop & takeaway:** Blijft de WooCommerce-shop (keramiek, kunst en kerst takeaway) op een subdomein of wordt die vervangen door een lichtere bestel- of aanvraagflow (bv. Netlify Forms / Blobs)?
3. **Menukaart-PDF vs. webkaart:** Vervangen we de externe PDF-menukaart op termijn door een rechtstreeks leesbare menupagina op de site?
4. **Nieuwe fotoshoot (MultiLab):** De foto's van het buitenterras (`913 px`) en het keramiekatelier (`1067 px`) hebben een beperkte bronresolutie. Een nieuwe fotoshoot door MultiLab levert consistente hoge resolutie (min. 2000 px), actuele seizoensgerechten en een eigen OG-deelafbeelding (1200 × 630 JPG).
5. **Formulieren & bevestigingsmails:** Volstaat doorverwijzen naar mail/telefoon voor feesten en privébrunches, of voegen we een aanvraagformulier via Netlify Forms (eventueel met Brevo-bevestigingsmail) toe?
6. **Analytics & privacy:** Wil De Kroniek GA4-statistieken (met cookiebanner en privacyverklaring) of liever volledig cookieloos blijven?
7. **Domein, redirects & lancering:** Inventaris maken van oude WordPress-URL's voor 301-redirects, domein- en mailrecords (MX/SPF/DKIM/DMARC) controleren vóór lancering, en `sitemap.xml` + 404-pagina + OG-afbeelding toevoegen.
