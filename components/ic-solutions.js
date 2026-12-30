// Custom element: <ic-solutions>
class IcSolutions extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="solutions" id="solutions">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow eyebrow-mint">Our key solutions</span>
      <h2 style="margin-top: 18px; color: var(--mint);">Built for what’s next</h2>
      <p class="muted">Intelligent, data-driven and secure solutions designed to move your business forward.</p>
    </div>

    <div class="solutions-grid">
      <article class="solution-card">
        <div class="solution-icon">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M16 5v6M16 21v6M5 16h6M21 16h6M9 9l4 4M19 19l4 4M23 9l-4 4M13 19l-4 4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>
        </div>
        <div>
          <h3>AI &amp; Automation</h3>
          <p>Intelligent solutions to automate processes, improve efficiency, and reduce costs.</p>
        </div>
      </article>

      <article class="solution-card">
        <div class="solution-icon">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M6 25V16M12 25V11M18 25V18M24 25V7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M6 25h21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        </div>
        <div>
          <h3>Data Analytics</h3>
          <p>Turn your data into actionable insights for smarter decision making.</p>
        </div>
      </article>

      <article class="solution-card">
        <div class="solution-icon">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><rect x="4" y="12" width="9" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="19" y="6" width="9" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="19" y="18" width="9" height="8" rx="2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M13 16h3v-6h3M16 16v6h3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div>
          <h3>System Integration</h3>
          <p>Seamlessly integrate systems and applications to streamline your business operations.</p>
        </div>
      </article>

      <article class="solution-card">
        <div class="solution-icon">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path d="M16 4 6 8v7c0 6 4.2 10 10 13 5.8-3 10-7 10-13V8L16 4Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M11.5 16l3 3 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
        <div>
          <h3>Cyber Security</h3>
          <p>Protect your business and data with industry-leading security solutions.</p>
        </div>
      </article>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-solutions")) {
  customElements.define("ic-solutions", IcSolutions);
}
