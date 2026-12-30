// Custom element: <ic-values-band>
class IcValuesBand extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="values-band">
  <div class="container">
    <h2 class="sr-only">Our values</h2>
    <div class="values-lines">
      <span>Innovative Technology</span>
      <span>Reliable Solutions</span>
      <span>Business Growth</span>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-values-band")) {
  customElements.define("ic-values-band", IcValuesBand);
}
