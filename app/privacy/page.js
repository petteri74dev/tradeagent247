export const metadata = {
  title: "Privacy Policy — TradeAgent247",
};

export default function Privacy() {
  return (
    <main className="wrap" style={{ padding: "72px 24px", maxWidth: 780 }}>
      <a href="/" style={{ color: "var(--neon)", fontSize: 14 }}>
        ← Home
      </a>
      <h1 style={{ fontSize: 34, margin: "18px 0 8px", letterSpacing: "-0.02em" }}>
        Privacy Policy
      </h1>
      <p style={{ color: "var(--text-3)", fontSize: 14, marginBottom: 28 }}>
        Draft — to be finalized in line with GDPR before launch.
      </p>

      <div style={{ color: "var(--text-2)", fontSize: 15.5, lineHeight: 1.7 }}>
        <h3 style={{ color: "var(--text)", marginTop: 24 }}>Data we collect</h3>
        <p>
          We collect the information provided at sign-up (email), payment
          details via our payment processor, and technical logs related to use
          of the service.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>API keys</h3>
        <p>
          Exchange API keys are stored encrypted and used solely to execute the
          trading you configure. The keys have no withdrawal rights.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>Your rights</h3>
        <p>
          You have the right to access, correct and delete your data. Contact
          us: hello@tradeagent247.com.
        </p>
      </div>
    </main>
  );
}
