export default function Home() {
  return (
    <>
      <nav className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="/">
            <span className="dot" />
            Trade<span className="mono">Agent</span>247
          </a>
          <div className="nav-links">
            <a className="hide-sm" href="#miten">
              Miten toimii
            </a>
            <a className="hide-sm" href="#ominaisuudet">
              Ominaisuudet
            </a>
            <a href="#hinnoittelu">Hinnoittelu</a>
            <a className="btn btn-primary" href="#hinnoittelu">
              Aloita
            </a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <span className="eyebrow">
            Walk-forward-validoitu strategia · Live 24/7
          </span>
          <h1>
            Automatisoitu kryptokaupankäynti — <em>omalla tililläsi,</em> omilla
            avaimillasi.
          </h1>
          <p className="lead">
            TradeAgent247 ajaa backtestattua ja walk-forward-validoitua
            kaupankäyntistrategiaa pörssitililläsi. Sinä säilytät varasi ja
            avaimesi koko ajan — me toimitamme ohjelmiston ja jatkuvat
            päivitykset.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href="#hinnoittelu">
              Katso hinnoittelu
            </a>
            <a className="btn btn-ghost btn-lg" href="#miten">
              Miten se toimii
            </a>
          </div>
          <p className="hero-note">
            Ei sijoitusneuvontaa · Et anna meille pääsyä varoihisi · Voit
            perua milloin tahansa
          </p>
        </div>
      </header>

      <section id="miten">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Miten se toimii</span>
            <h2>Kolme askelta livekäyntiin</h2>
            <p>
              Sinä hallitset kaikkea. Botti saa vain kaupankäyntioikeuden — ei
              koskaan oikeutta nostaa varoja tililtäsi.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <div className="num">01</div>
              <h3>Yhdistä pörssi</h3>
              <p>
                Luot pörssissäsi API-avaimen, jolla on vain kaupankäynti- ja
                lukuoikeus — ei nosto-oikeutta. Liität avaimen dashboardiin.
              </p>
            </div>
            <div className="card">
              <div className="num">02</div>
              <h3>Botti ajaa strategiaa</h3>
              <p>
                TradeAgent247 seuraa markkinaa 24/7 ja toteuttaa validoidun
                strategian sääntöjä automaattisesti sinun tililläsi, sisäänrakennetulla
                riskienhallinnalla.
              </p>
            </div>
            <div className="card">
              <div className="num">03</div>
              <h3>Seuraa tuloksia</h3>
              <p>
                Näet avoimet positiot, tuloskäyrän ja kaikki kaupat reaaliajassa
                dashboardista. Voit pysäyttää botin milloin tahansa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="ominaisuudet">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Ominaisuudet</span>
            <h2>Rakennettu läpinäkyvyydelle ja riskienhallinnalle</h2>
          </div>
          <div className="grid-2">
            <div className="feat">
              <div className="ic">W</div>
              <div>
                <h4>Walk-forward-validointi</h4>
                <p>
                  Strategia testataan aina jaksolla, jota optimointi ei nähnyt —
                  ei pelkkiä kauniita backtestejä.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">K</div>
              <div>
                <h4>Sinä omistat avaimet</h4>
                <p>
                  API-avaimessa ei ole nosto-oikeutta. Varasi pysyvät omalla
                  pörssitililläsi koko ajan.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">R</div>
              <div>
                <h4>Kerroksellinen riskienhallinta</h4>
                <p>
                  ATR-pohjainen trailing-stop, kova stop-loss, drawdown- ja
                  cooldown-suojat sisäänrakennettuna.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">↻</div>
              <div>
                <h4>Jatkuvat päivitykset</h4>
                <p>
                  Strategia paranee ajan myötä. Pro-tilaajat saavat päivitykset
                  automaattisesti ilman lisämaksua.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">◱</div>
              <div>
                <h4>Läpinäkyvä tuloskäyrä</h4>
                <p>
                  Kaikki kaupat ja PnL näkyvissä dashboardissa — myös
                  tappiolliset päivät. Ei kaunistelua.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">■</div>
              <div>
                <h4>Peru koska tahansa</h4>
                <p>
                  Ei sitoutumista. Pysäytä botti ja peru tilaus yhdellä
                  klikkauksella.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="hinnoittelu">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Hinnoittelu</span>
            <h2>Aloita pienellä, skaalaa kun luotat</h2>
            <p>
              Ohjelmistotilaus. Ei tulostakuita — mikään kaupankäynti ei ole
              riskitöntä.
            </p>
          </div>

          <div className="founding">
            <p>
              <b>Founding member</b> — ensimmäiset 50 tilaajaa saavat Pro-tason
              hintaan <b>499 € / 2 vuotta</b>. Aikaisin pääsy + suora vaikutus
              tuotteen suuntaan.
            </p>
            <a className="btn btn-primary" href="#hinnoittelu">
              Varaa paikka
            </a>
          </div>

          <div className="prices">
            <div className="price">
              <div className="tier">Starter</div>
              <div className="amount">
                29 € <small>/ kk</small>
              </div>
              <ul>
                <li>Reaaliaikaiset signaalit</li>
                <li>Live-dashboard ja tuloskäyrä</li>
                <li>Ei automaattista toteutusta</li>
                <li>Sähköpostituki</li>
              </ul>
              <a className="btn btn-ghost" href="#">
                Valitse Starter
              </a>
            </div>

            <div className="price hot">
              <div className="tag">Suosituin</div>
              <div className="tier">Pro</div>
              <div className="amount">
                79 € <small>/ kk</small>
              </div>
              <ul>
                <li>Täysi automaatio omalla tililläsi</li>
                <li>Jatkuvat strategiapäivitykset</li>
                <li>Kerroksellinen riskienhallinta</li>
                <li>Prioriteettituki</li>
              </ul>
              <a className="btn btn-primary" href="#">
                Valitse Pro
              </a>
            </div>

            <div className="price">
              <div className="tier">Pro vuosi</div>
              <div className="amount">
                790 € <small>/ vuosi</small>
              </div>
              <ul>
                <li>Kaikki Pro-ominaisuudet</li>
                <li>Kaksi kuukautta ilmaiseksi</li>
                <li>Paras hinta pitkäaikaiseen käyttöön</li>
                <li>Prioriteettituki</li>
              </ul>
              <a className="btn btn-ghost" href="#">
                Valitse vuosi
              </a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Usein kysyttyä</span>
            <h2>Selkeät vastaukset</h2>
          </div>
          <div className="faq-item">
            <h4>Onko rahani turvassa?</h4>
            <p>
              Varasi pysyvät omalla pörssitililläsi. Botti käyttää API-avainta,
              jossa on vain kaupankäyntioikeus — ei oikeutta siirtää tai nostaa
              varoja. Sinä hallitset avaimia ja voit peruuttaa ne milloin
              tahansa.
            </p>
          </div>
          <div className="faq-item">
            <h4>Takaatteko tuoton?</h4>
            <p>
              Emme. Kaikkeen kaupankäyntiin liittyy tappioriski. Julkaisemme
              validointimenetelmämme ja live-tulokset läpinäkyvästi, mutta
              historiallinen tuotto ei ole tae tulevasta.
            </p>
          </div>
          <div className="faq-item">
            <h4>Onko tämä sijoitusneuvontaa?</h4>
            <p>
              Ei. TradeAgent247 on ohjelmistotyökalu, jota käytät itse omalla
              vastuullasi. Emme anna henkilökohtaisia sijoitussuosituksia emmekä
              hoida kenenkään varoja.
            </p>
          </div>
          <div className="faq-item">
            <h4>Mitä pörssejä tuette?</h4>
            <p>
              Ensimmäinen tuettu pörssi on Hyperliquid. Lisää pörssejä tulossa.
              Kerromme dashboardissa aina tarkasti, mitä oikeuksia API-avain
              tarvitsee.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="risk">
            <b>Riskivaroitus.</b> Kryptovaluuttojen ja johdannaisten
            kaupankäynti sisältää merkittävän riskin menettää sijoitettu pääoma,
            erityisesti vipua käytettäessä. Aiempi tuotto ei ole tae tulevasta.
            TradeAgent247 tarjoaa ohjelmistotyökalun eikä anna sijoitusneuvontaa
            tai hoida asiakkaiden varoja. Käytät palvelua omalla vastuullasi.
            Sijoita vain summa, jonka sinulla on varaa menettää.
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <a className="brand" href="/">
              <span className="dot" />
              Trade<span className="mono">Agent</span>247
            </a>
            <div className="foot-links">
              <a href="#miten">Miten toimii</a>
              <a href="#hinnoittelu">Hinnoittelu</a>
              <a href="/ehdot/">Käyttöehdot</a>
              <a href="/tietosuoja/">Tietosuoja</a>
              <a href="mailto:hello@tradeagent247.com">Ota yhteyttä</a>
            </div>
          </div>
          <div>
            © {new Date().getFullYear()} TradeAgent247. Ei sijoitusneuvontaa.
            Kaupankäynti sisältää riskin pääoman menetyksestä.
          </div>
        </div>
      </footer>
    </>
  );
}
