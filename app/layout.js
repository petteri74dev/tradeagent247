import "./globals.css";

export const metadata = {
  title: "TradeAgent247 — Automatisoitu kryptokaupankäyntibotti",
  description:
    "Backtestattu ja walk-forward-validoitu kaupankäyntibotti, joka ajaa strategiaa omalla pörssitililläsi ja omilla API-avaimillasi. Ei sijoitusneuvontaa.",
  metadataBase: new URL("https://tradeagent247.com"),
  openGraph: {
    title: "TradeAgent247 — Automatisoitu kryptokaupankäyntibotti",
    description:
      "Botti ajaa validoitua strategiaa omalla tililläsi, omilla avaimillasi. Sinä hallitset varojasi koko ajan.",
    url: "https://tradeagent247.com",
    siteName: "TradeAgent247",
    locale: "fi_FI",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fi">
      <body>{children}</body>
    </html>
  );
}
