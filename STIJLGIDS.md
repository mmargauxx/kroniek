# Stijlgids — De Kroniek

Laatst bijgewerkt: 2 december 2026

## Sfeer & uitgangspunten

Warm huiskamerrestaurant in een jaren 30-villa in Deinze. De visuele taal combineert het petrolgroen uit het interieur, warm ongebleekt papier en een terughoudend messingaccent met subtiele art-decoverwijzingen (fijne lijnen, rustige verhoudingen). Geen visuele ruis, geen eyebrows of opvultekst: fotografie en heldere typografie dragen het verhaal.

## Kleurtokens (`src/index.css`)

| Token | Hex / waarde | Gebruik |
| --- | --- | --- |
| `--canvas` | `#F6F1EA` | Hoofdachtergrond (warm ongebleekt papier) |
| `--surface` | `#EDE5DA` | Zachte secties, kaarten en menuvlakken |
| `--ink` | `#162E2D` | Primaire tekstkleur (diep donkergroen-antraciet) |
| `--ink-muted` | `#4A5E5D` | Secundaire tekst, ondertitels en toelichtingen |
| `--petrol` | `#164645` | Donkere contrastsecties, primaire knoppen, lambrisering-accent |
| `--petrol-deep` | `#0F3534` | Hover-staat en diepere ondergrond bij petrolvlakken |
| `--accent` | `#9A7542` | Eén warm messing/oker accent voor focus, details en links op lichte achtergrond |
| `--accent-light` | `#D1B182` | Accent op donkere petrolachtergronden |
| `--line` | `rgba(22, 46, 45, 0.14)` | Fijne scheidingslijnen op lichte vlakken |
| `--line-light` | `rgba(246, 241, 234, 0.18)` | Fijne scheidingslijnen op donkere vlakken |

Contrasten worden op zowel lichte (`--canvas`/`--surface`) als donkere (`--petrol`) vlakken getoetst volgens WCAG AA. Focusstijlen gebruiken steeds `2px solid var(--accent)` met `outline-offset: 3px`.

## Typografie (self-hosted via `@fontsource`)

- **Display & koppen:** `Cormorant Garamond` (400, 400 italic, 500, 500 italic, 600), fallback `Georgia, serif`. Gebruikt voor `h1`–`h4`, citaten en sectietitels.
- **Broodtekst & UI:** `Plus Jakarta Sans` (400, 500, 600), fallback `-apple-system, BlinkMacSystemFont, sans-serif`. Gebruikt voor alinea's, navigatie, knoppen, menuregels en openingsuren.
- **Schrijfstijl:** Warm, persoonlijk Vlaams Nederlands met correcte accenten (`crème brûlée`, `côte à l'os`, `gamba’s`, `Anne’s`). Geen onnodige uitroeptekens of generieke vultekst.

## Logo & ornamenten

- Het woordmerk staat in `public/logo-kroniek-mask.svg` en wordt weergegeven via `.logo-mask` (`background-color: currentColor`), zodat het automatisch meekleurt op lichte én donkere secties.
- Subtiele papierkorrel via `.grain-overlay` (`opacity: 0.028`, `pointer-events: none`) zonder repaint tijdens scrollen.
- Fijne art-deco scheidingslijnen via `.ornament-rule`.

## Knoppen & witruimte

- **Primaire actie** (bv. *Reserveer een tafel*): volle knop in `--petrol` met tekst in `--canvas`, hover naar `--petrol-deep` (of omgekeerd op donkere vlakken).
- **Secundaire actie** (bv. *Bekijk de kaart*): transparant met fijne rand (`--line` / `--line-light`) en subtiele achtergrondvulling bij hover.
- **Witruimte:** Ruime verticale sectiemarges zodat fotografie, menulijsten en witruimte ademruimte krijgen. Mobiel eerst ontworpen (getest vanaf 360 px), vloeiend opschalend naar tablet en 1280 px+.

## Beweging & toegankelijkheid

- **Eén bewegingscurve:** `--ease-kroniek: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Hero-animatie:** Pure CSS-keyframes (`.hero-rise`, `1.15s`–`1.3s`) die onmiddellijk starten zonder op JavaScript te wachten.
- **Scroll-reveals:** CSS-overgangen (`1.2s`) die enkel actief zijn onder `.js-ready`, zodat alle inhoud zonder JavaScript direct zichtbaar blijft.
- **Hover-overgangen:** `550ms`–`600ms` op knoppen en links (`.kroniek-transition`), `700ms` subtiele schaalvergroting (`1.03`) op foto's (`.kroniek-photo-zoom`).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` schakelt alle animaties, scroll-reveals en hover-zooms volledig uit.

## Fotografie & beeldbestanden

- Alle foto's staan als responsieve WebP's (`q=82`) in `public/images/` in breedtes `600`, `900`, `1400` en `2000` px (zonder opschaling als het origineel kleiner is).
- Elke afbeelding gebruikt `ResponsiveImage` met `srcSet`, passende `sizes`, expliciete `width`/`height` tegen layout shift, beschrijvende Nederlandse `alt`-tekst en een afgestemde `objectPosition`.
- Boven de vouw (`hero`) laadt `eager` met `fetchPriority="high"`; alle overige foto's laden `lazy`.
