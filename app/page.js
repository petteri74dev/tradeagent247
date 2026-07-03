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
            <a className="hide-sm" href="#how">
              How it works
            </a>
            <a className="hide-sm" href="#features">
              Features
            </a>
            <a href="#pricing">Pricing</a>
            <a className="btn btn-primary" href="#pricing">
              Get started
            </a>
          </div>
        </div>
      </nav>

      <header className="hero">
        <div className="wrap">
          <span className="eyebrow">Walk-forward validated · Live 24/7</span>
          <h1>
            The crypto bot that returned <em>+26.6%</em> while the market
            dropped 22%.
          </h1>
          <p className="lead">
            TradeAgent247 runs a backtested, walk-forward-validated strategy on
            your own exchange account. You keep your funds and your keys — we
            provide the software and the continuous updates.
          </p>

          <div className="stats">
            <div className="stat">
              <div className="v pos">+26.6%</div>
              <div className="l">Holdout return</div>
            </div>
            <div className="stat">
              <div className="v">1.65</div>
              <div className="l">Sharpe ratio</div>
            </div>
            <div className="stat">
              <div className="v neg">−22.3%</div>
              <div className="l">Market, same period</div>
            </div>
            <div className="stat">
              <div className="v">24/7</div>
              <div className="l">Fully automated</div>
            </div>
          </div>
          <p className="stats-cap">
            Backtested walk-forward holdout (Apr–Jul 2026) — a period the
            optimizer never saw. Past performance is not a guarantee of future
            results.
          </p>

          <div className="hero-cta">
            <a className="btn btn-primary btn-lg" href="#pricing">
              See pricing
            </a>
            <a className="btn btn-ghost btn-lg" href="#how">
              How it works
            </a>
          </div>
          <p className="hero-note">
            Not financial advice · You keep custody of your keys and funds ·
            Cancel anytime
          </p>
        </div>
      </header>

      <section id="how">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">How it works</span>
            <h2>Three steps to going live</h2>
            <p>
              You stay in control of everything. The bot only gets trading
              permission — never the right to withdraw funds from your account.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <div className="num">01</div>
              <h3>Connect your exchange</h3>
              <p>
                Create an API key on your exchange with trade and read access
                only — no withdrawal rights. Connect it in the dashboard.
              </p>
            </div>
            <div className="card">
              <div className="num">02</div>
              <h3>The bot runs the strategy</h3>
              <p>
                TradeAgent247 watches the market 24/7 and executes the validated
                strategy on your account automatically, with built-in risk
                management.
              </p>
            </div>
            <div className="card">
              <div className="num">03</div>
              <h3>Track your results</h3>
              <p>
                See open positions, your equity curve and every trade in real
                time from the dashboard. Stop the bot whenever you want.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Features</span>
            <h2>Built for transparency and risk management</h2>
          </div>
          <div className="grid-2">
            <div className="feat">
              <div className="ic">W</div>
              <div>
                <h4>Walk-forward validation</h4>
                <p>
                  The strategy is always tested on a period the optimizer never
                  saw — not just pretty backtests.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">K</div>
              <div>
                <h4>You own the keys</h4>
                <p>
                  The API key has no withdrawal rights. Your funds stay on your
                  own exchange account at all times.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">R</div>
              <div>
                <h4>Layered risk management</h4>
                <p>
                  ATR-based trailing stop, hard stop-loss, drawdown and cooldown
                  guards built in.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">↻</div>
              <div>
                <h4>Continuous updates</h4>
                <p>
                  The strategy improves over time. Pro subscribers get updates
                  automatically at no extra cost.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">◱</div>
              <div>
                <h4>Transparent equity curve</h4>
                <p>
                  Every trade and PnL visible in the dashboard — including
                  losing days. No cherry-picking.
                </p>
              </div>
            </div>
            <div className="feat">
              <div className="ic">■</div>
              <div>
                <h4>Cancel anytime</h4>
                <p>
                  No lock-in. Stop the bot and cancel your subscription with a
                  single click.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">Pricing</span>
            <h2>Start small, scale as you trust it</h2>
            <p>
              Software subscription. No return guarantees — no trading is
              risk-free.
            </p>
          </div>

          <div className="founding">
            <p>
              <b>Founding member</b> — the first 50 subscribers get Pro at{" "}
              <b>€499 / 2 years</b>. Early access + direct influence on the
              product roadmap.
            </p>
            <a className="btn btn-primary" href="#pricing">
              Claim a spot
            </a>
          </div>

          <div className="prices">
            <div className="price">
              <div className="tier">Starter</div>
              <div className="amount">
                €29 <small>/ mo</small>
              </div>
              <ul>
                <li>Real-time signals</li>
                <li>Live dashboard and equity curve</li>
                <li>No automated execution</li>
                <li>Email support</li>
              </ul>
              <a className="btn btn-ghost" href="#">
                Choose Starter
              </a>
            </div>

            <div className="price hot">
              <div className="tag">Most popular</div>
              <div className="tier">Pro</div>
              <div className="amount">
                €79 <small>/ mo</small>
              </div>
              <ul>
                <li>Full automation on your own account</li>
                <li>Continuous strategy updates</li>
                <li>Layered risk management</li>
                <li>Priority support</li>
              </ul>
              <a className="btn btn-primary" href="#">
                Choose Pro
              </a>
            </div>

            <div className="price">
              <div className="tier">Pro annual</div>
              <div className="amount">
                €790 <small>/ yr</small>
              </div>
              <ul>
                <li>All Pro features</li>
                <li>Two months free</li>
                <li>Best price for long-term use</li>
                <li>Priority support</li>
              </ul>
              <a className="btn btn-ghost" href="#">
                Choose annual
              </a>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <span className="kicker">FAQ</span>
            <h2>Clear answers</h2>
          </div>
          <div className="faq-item">
            <h4>Are my funds safe?</h4>
            <p>
              Your funds stay on your own exchange account. The bot uses an API
              key with trade permission only — no right to move or withdraw
              funds. You control the keys and can revoke them anytime.
            </p>
          </div>
          <div className="faq-item">
            <h4>Do you guarantee returns?</h4>
            <p>
              No. All trading carries the risk of loss. We publish our
              validation methodology and live results transparently, but past
              performance is not indicative of future results.
            </p>
          </div>
          <div className="faq-item">
            <h4>Is this financial advice?</h4>
            <p>
              No. TradeAgent247 is a software tool you run yourself at your own
              risk. We do not provide personal investment recommendations and we
              do not manage anyone&apos;s funds.
            </p>
          </div>
          <div className="faq-item">
            <h4>Which exchanges do you support?</h4>
            <p>
              The first supported exchange is Hyperliquid, with more to come. We
              always state exactly which permissions the API key needs.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="risk">
            <b>Risk warning.</b> Trading cryptocurrencies and derivatives
            carries a significant risk of losing your invested capital,
            especially when using leverage. Past performance is not a guarantee
            of future results. TradeAgent247 provides a software tool and does
            not give investment advice or manage client funds. You use the
            service at your own risk. Only invest what you can afford to lose.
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
              <a href="#how">How it works</a>
              <a href="#pricing">Pricing</a>
              <a href="/terms/">Terms</a>
              <a href="/privacy/">Privacy</a>
              <a href="mailto:hello@tradeagent247.com">Contact</a>
            </div>
          </div>
          <div>
            © {new Date().getFullYear()} TradeAgent247. Not financial advice.
            Trading carries the risk of losing your capital.
          </div>
        </div>
      </footer>
    </>
  );
}
