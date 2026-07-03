export const metadata = {
  title: "Tietosuoja — TradeAgent247",
};

export default function Privacy() {
  return (
    <main className="wrap" style={{ padding: "72px 24px", maxWidth: 780 }}>
      <a href="/" style={{ color: "var(--neon)", fontSize: 14 }}>
        ← Etusivu
      </a>
      <h1 style={{ fontSize: 34, margin: "18px 0 8px", letterSpacing: "-0.02em" }}>
        Tietosuojaseloste
      </h1>
      <p style={{ color: "var(--text-3)", fontSize: 14, marginBottom: 28 }}>
        Luonnos — viimeistellään GDPR-vaatimusten mukaisesti ennen lanseerausta.
      </p>

      <div style={{ color: "var(--text-2)", fontSize: 15.5, lineHeight: 1.7 }}>
        <h3 style={{ color: "var(--text)", marginTop: 24 }}>Kerättävät tiedot</h3>
        <p>
          Keräämme rekisteröitymisessä annetut tiedot (sähköposti), maksutiedot
          maksunvälittäjän kautta sekä palvelun käyttöön liittyvät tekniset
          lokit.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>API-avaimet</h3>
        <p>
          Pörssin API-avaimet säilytetään salattuina ja niitä käytetään
          ainoastaan asiakkaan valitseman kaupankäynnin toteuttamiseen. Avaimissa
          ei ole nosto-oikeutta.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>Oikeutesi</h3>
        <p>
          Sinulla on oikeus tarkastaa, oikaista ja poistaa tietosi. Ota yhteyttä:
          hello@tradeagent247.com.
        </p>
      </div>
    </main>
  );
}
