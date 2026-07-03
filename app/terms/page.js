export const metadata = {
  title: "Terms of Service — TradeAgent247",
};

export default function Terms() {
  return (
    <main className="wrap" style={{ padding: "72px 24px", maxWidth: 780 }}>
      <a href="/" style={{ color: "var(--neon)", fontSize: 14 }}>
        ← Home
      </a>
      <h1 style={{ fontSize: 34, margin: "18px 0 8px", letterSpacing: "-0.02em" }}>
        Terms of Service
      </h1>
      <p style={{ color: "var(--text-3)", fontSize: 14, marginBottom: 28 }}>
        Draft — to be finalized with a lawyer before commercial launch.
      </p>

      <div style={{ color: "var(--text-2)", fontSize: 15.5, lineHeight: 1.7 }}>
        <h3 style={{ color: "var(--text)", marginTop: 24 }}>1. Nature of the service</h3>
        <p>
          TradeAgent247 is a software tool for automated trading. The service is
          not an investment service, investment advice, or portfolio
          management. We do not manage client funds and do not exercise
          discretion over your account beyond the rules of the software you
          configure yourself.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>2. Limitation of liability</h3>
        <p>
          Trading carries the risk of losing your invested capital. You use the
          service at your own risk. We do not guarantee returns and are not
          liable for losses arising from trading.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>3. API keys</h3>
        <p>
          You are responsible for granting the exchange API key trade and read
          permissions only, without withdrawal rights. You can revoke the keys
          and stop the service at any time.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>4. Subscription and cancellation</h3>
        <p>
          The subscription is ongoing and billed per the selected period. You
          may cancel at any time, after which access ends at the end of the
          current billing period.
        </p>
      </div>
    </main>
  );
}
