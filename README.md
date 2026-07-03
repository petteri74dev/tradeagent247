# TradeAgent247

Marketing- ja hinnoittelusivu automatisoidulle kryptokaupankäyntibotille.
Next.js (App Router) staattisena exporttina, deployataan Cloudflare Workersille.

## Kehitys

```bash
npm install
npm run dev      # http://localhost:3000
```

## Tuotantobuild

```bash
npm run build    # tuottaa staattisen sivuston kansioon ./out
```

## Deploy (Cloudflare)

Sivu on konfiguroitu Cloudflare Workers Static Assets -deployiin (`wrangler.jsonc`).

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Output:** `./out`

Kun repo on kytketty Cloudflareen (Workers & Pages → Connect GitHub), jokainen
`main`-haaraan tehty push julkaisee sivun automaattisesti.

## Rakenne

- `app/page.js` — etusivu (hero, miten toimii, ominaisuudet, hinnoittelu, FAQ)
- `app/ehdot/` ja `app/tietosuoja/` — juridiset luonnossivut
- `app/globals.css` — teema (neon-oranssi #FF6000)

## Huom

Sivu myy **ohjelmistoa**, jonka asiakas ajaa omalla pörssitilillään omilla
API-avaimillaan. Ei sijoitusneuvontaa eikä omaisuudenhoitoa. Vahvista malli
juristilla ennen kaupallista lanseerausta.
