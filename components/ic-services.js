// Custom element: <ic-services>
class IcServices extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section services" id="services">
  <div class="container">
    <div class="section-head">
      <h2>Our Services</h2>
      <p class="muted">From ideation to execution, we partner with you to create exceptional software that
        aligns with your business goals. Experience bespoke development where every feature is designed to
        enhance your operations.</p>
    </div>

    <div class="services-grid">
      <article class="service-card">
        <div class="service-top">
          <div class="service-icon tone-green">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M11 9 5 16l6 7M21 9l6 7-6 7M18 7l-4 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <span class="service-num" aria-hidden="true">01</span>
        </div>
        <h3>Custom Software Development</h3>
        <p>Process of designing, building, deploying, and maintaining software tailored specifically to a
          particular business or user’s unique needs.</p>
      </article>

      <article class="service-card">
        <div class="service-top">
          <div class="service-icon tone-mint">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M16 6a10 10 0 1 0 10 10M16 16l7-7M23 9h4V5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="16" r="2.2" fill="currentColor"/></svg>
          </div>
          <span class="service-num" aria-hidden="true">02</span>
        </div>
        <h3>AI Automation &amp; Machine Learning</h3>
        <p>AI automation uses artificial intelligence to perform tasks automatically with minimal human
          involvement. Machine learning lets systems learn patterns from data and improve over time without
          being explicitly programmed.</p>
      </article>

      <article class="service-card">
        <div class="service-top">
          <div class="service-icon tone-blue">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><rect x="10" y="4" width="12" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M14 8h4M14 24h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
          </div>
          <span class="service-num" aria-hidden="true">03</span>
        </div>
        <h3>Web &amp; Mobile Apps</h3>
        <p>App ideas or product strategy, UI/UX design, tech stack recommendations, cross-platform vs native
          apps, backend architecture, app marketing or monetization, debugging or code review.</p>
      </article>

      <article class="service-card">
        <div class="service-top">
          <div class="service-icon tone-slate">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M9 20a5 5 0 0 1 .6-9.9A7 7 0 0 1 23 11a4.5 4.5 0 0 1 .5 9H9Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M13 24v3M19 24v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
          </div>
          <span class="service-num" aria-hidden="true">04</span>
        </div>
        <h3>Cloud &amp; DevOps</h3>
        <p>Cloud &amp; DevOps is a powerful combination of practices, tools, and culture that helps teams
          build, deploy, and scale applications efficiently in the cloud.</p>
      </article>

      <article class="service-card">
        <div class="service-top">
          <div class="service-icon tone-orange">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><circle cx="9" cy="9" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="23" cy="23" r="3.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 10.5c7 0 5 11.5 9 12.5M20 21.5l3 1.5-1 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <span class="service-num" aria-hidden="true">05</span>
        </div>
        <h3>System Integration / ERP / CRM</h3>
        <p>Connects different software systems so they work together. Manages core business operations in one
          platform. Manages customer interactions and sales.</p>
      </article>

      <article class="service-card">
        <div class="service-top">
          <div class="service-icon tone-green">
            <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M16 5a11 11 0 1 0 11 11v-2h-11v2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 5v11l8-2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
          </div>
          <span class="service-num" aria-hidden="true">06</span>
        </div>
        <h3>IT Consulting &amp; Support</h3>
        <p>IT consultation &amp; support typically includes services that help businesses plan, manage,
          secure, and troubleshoot their technology systems.</p>
      </article>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-services")) {
  customElements.define("ic-services", IcServices);
}
