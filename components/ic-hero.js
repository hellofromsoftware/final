// Custom element: <ic-hero>
class IcHero extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="hero">
  <div class="hero-glow glow-a" aria-hidden="true"></div>
  <div class="hero-glow glow-b" aria-hidden="true"></div>

  <div class="container hero-grid">
    <div class="hero-copy">
      <span class="eyebrow eyebrow-mint">Software services company</span>
      <h1>Build Better <em>Software</em></h1>
      <p class="lead">Helping businesses innovate through custom technology. Transforming ideas into
        high-performance digital products.</p>

      <div class="hero-cta">
        <a class="pill pill-green pill-lg" href="#services">Our Services</a>
        <a class="pill pill-dark-soft pill-lg" href="mailto:mailtous@inficodesolutions.com">Get in touch</a>
      </div>

      <!--
      <div class="hero-stats">
        <div><strong>06</strong><span>Core services</span></div>
        <div><strong>09</strong><span>Industries served</span></div>
        <div><strong>04</strong><span>Step delivery process</span></div>
      </div>
      -->
    </div>

    <div class="hero-visual" aria-hidden="true">
      <div class="dashboard">
        <div class="dash-window">
          <div class="dash-bar">
            <span class="dash-dot"></span>
            <span class="dash-dot"></span>
            <span class="dash-dot"></span>
            <span class="dash-url">inficodesolutions.com/dashboard</span>
          </div>
          <div class="dash-body">
            <div class="dash-head">
              <span class="dash-title">Platform overview</span>
              <span class="dash-pill">● All systems operational</span>
            </div>

            <div class="dash-metrics">
              <div class="metric"><strong>99.9%</strong><span>Uptime</span></div>
              <div class="metric"><strong>42ms</strong><span>Response</span></div>
              <div class="metric"><strong>12</strong><span>Deployments</span></div>
            </div>

            <div class="chart">
              <svg viewBox="0 0 420 96" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" style="stop-color: var(--green-action)" stop-opacity=".35"/>
                    <stop offset="1" style="stop-color: var(--green-action)" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M0 78 C40 70 60 74 90 58 C120 42 140 56 175 46 C210 36 230 48 265 32 C300 16 330 30 360 20 C385 12 405 16 420 10 L420 96 L0 96 Z" fill="url(#area)"/>
                <path d="M0 78 C40 70 60 74 90 58 C120 42 140 56 175 46 C210 36 230 48 265 32 C300 16 330 30 360 20 C385 12 405 16 420 10" fill="none" style="stroke: var(--green-action)" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="360" cy="20" r="4" style="fill: var(--green-action)"/>
              </svg>
            </div>

            <div class="code">
              <div><span class="c">// deploy production</span></div>
              <div><span class="k">const</span> app = <span class="k">await</span> deploy(<span class="s">"inficode"</span>);</div>
              <div><span class="k">if</span> (app.healthy) <span class="s">✓ live</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="float-chip chip-deploy">
        <span class="chip-icon">
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span><strong>Deployment successful</strong><small>Production · just now</small></span>
      </div>

      <div class="float-chip chip-uptime">
        <span><strong>24 / 7 support</strong><small>Monitoring &amp; optimisation</small></span>
      </div>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-hero")) {
  customElements.define("ic-hero", IcHero);
}
