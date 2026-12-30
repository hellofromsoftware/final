// Custom element: <ic-contact-band>
class IcContactBand extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="contact-band" id="connect">
  <div class="container contact-inner">
    <div>
      <span class="eyebrow eyebrow-soft">Let’s build together</span>
      <h2 style="margin-top: 18px;">Ready to Start Your Project?</h2>
      <p class="lead">Let’s build something amazing together. From modern websites to scalable software,
        our team is ready to bring your ideas to life.</p>
    </div>

    <div class="contact-right">
      <div class="contact-cards">
      <a class="contact-card" href="mailto:mailtous@inficodesolutions.com">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span>
          <small>Email us</small>
          <strong>mailtous@inficodesolutions.com</strong>
        </span>
      </a>

      <a class="contact-card" href="tel:+919674051222">
        <span class="contact-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6.6 3.8 9 4.3c.5.1.9.5 1 1l.7 3.2c.1.5-.1 1-.5 1.3l-1.6 1.1a13 13 0 0 0 5.5 5.5l1.1-1.6c.3-.4.8-.6 1.3-.5l3.2.7c.5.1.9.5 1 1l.5 2.4c.1.7-.4 1.3-1.1 1.4-1.2.2-2.4.3-3.6.3C10.3 20.1 3.9 13.7 3.9 6.8c0-1.2.1-2.4.3-3.6.1-.7.7-1.2 1.4-1.1l1 .7Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
        </span>
        <span>
          <small>Call us</small>
          <strong>+91 96740 51222</strong>
        </span>
      </a>
      </div>

      <div class="contact-cta">
        <a class="pill pill-mint pill-lg" href="mailto:mailtous@inficodesolutions.com">Start a project</a>
      </div>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-contact-band")) {
  customElements.define("ic-contact-band", IcContactBand);
}
