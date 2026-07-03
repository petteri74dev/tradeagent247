import "./globals.css";

export const metadata = {
  title: "TradeAgent247 — Automated Crypto Trading Bot",
  description:
    "A backtested, walk-forward-validated trading bot that runs on your own exchange account with your own API keys. Not financial advice.",
  metadataBase: new URL("https://tradeagent247.com"),
  openGraph: {
    title: "TradeAgent247 — Automated Crypto Trading Bot",
    description:
      "The bot runs a validated strategy on your own account, with your own keys. You stay in control of your funds at all times.",
    url: "https://tradeagent247.com",
    siteName: "TradeAgent247",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
