// Custom element: <ic-photo-cta>
class IcPhotoCta extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section photo-cta" style="padding-top: 104px;">
  <div class="container">
    <div class="photo-card">
      <div class="photo-card-content">
        <span class="eyebrow eyebrow-mint">Your vision, our craft</span>
        <h2 style="margin-top: 18px;">Transform Your Ideas Into Digital Solutions</h2>
        <p>From the first workshop to launch and beyond, we build products that are made to last.</p>
        <a class="pill pill-mint pill-lg" style="margin-top: 26px;" href="#connect">Start a project</a>
      </div>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-photo-cta")) {
  customElements.define("ic-photo-cta", IcPhotoCta);
}
