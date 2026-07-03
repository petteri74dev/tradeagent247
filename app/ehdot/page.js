export const metadata = {
  title: "Käyttöehdot — TradeAgent247",
};

export default function Terms() {
  return (
    <main className="wrap" style={{ padding: "72px 24px", maxWidth: 780 }}>
      <a href="/" style={{ color: "var(--neon)", fontSize: 14 }}>
        ← Etusivu
      </a>
      <h1 style={{ fontSize: 34, margin: "18px 0 8px", letterSpacing: "-0.02em" }}>
        Käyttöehdot
      </h1>
      <p style={{ color: "var(--text-3)", fontSize: 14, marginBottom: 28 }}>
        Luonnos — viimeistellään juristin kanssa ennen kaupallista lanseerausta.
      </p>

      <div style={{ color: "var(--text-2)", fontSize: 15.5, lineHeight: 1.7 }}>
        <h3 style={{ color: "var(--text)", marginTop: 24 }}>1. Palvelun luonne</h3>
        <p>
          TradeAgent247 on ohjelmistotyökalu automatisoituun kaupankäyntiin.
          Palvelu ei ole sijoituspalvelu, sijoitusneuvonta eikä omaisuudenhoito.
          Emme hoida asiakkaiden varoja emmekä käytä harkintavaltaa asiakkaan
          tilillä muutoin kuin asiakkaan itse asettaman ohjelmiston säännöillä.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>2. Vastuunrajoitus</h3>
        <p>
          Kaupankäynti sisältää riskin sijoitetun pääoman menettämisestä.
          Asiakas käyttää palvelua omalla vastuullaan. Emme takaa tuottoa emmekä
          vastaa kaupankäynnistä aiheutuvista tappioista.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>3. API-avaimet</h3>
        <p>
          Asiakas vastaa siitä, että pörssin API-avaimelle annetaan vain
          kaupankäynti- ja lukuoikeus ilman nosto-oikeutta. Asiakas voi
          peruuttaa avaimet ja pysäyttää palvelun milloin tahansa.
        </p>

        <h3 style={{ color: "var(--text)", marginTop: 24 }}>4. Tilaus ja peruutus</h3>
        <p>
          Tilaus on toistaiseksi voimassa oleva ja laskutetaan valitun jakson
          mukaan. Asiakas voi peruuttaa tilauksen milloin tahansa, jolloin pääsy
          päättyy kuluvan laskutusjakson lopussa.
        </p>
      </div>
    </main>
  );
}
