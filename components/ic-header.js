// Custom element: <ic-header>
class IcHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="#" aria-label="Inficode Solutions home">
      <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
      <span class="brand-word">Inficode <span>Solutions</span></span>
    </a>

    <nav class="primary-nav" aria-label="Primary">
      <a href="#services">Services</a>
      <a href="#solutions">Solutions</a>
      <a href="#industries">Industries</a>
      <a href="#process">Process</a>
      <a href="#about">About Us</a>
    </nav>

    <div class="header-actions">
      <a class="pill pill-ghost" href="#connect">Contact</a>
      <a class="pill pill-slate" href="#connect">Get in touch</a>

      <details class="mobile-nav">
        <summary aria-label="Open menu">
          <span class="burger" aria-hidden="true"><span></span><span></span></span>
        </summary>
        <nav class="mobile-menu" aria-label="Mobile">
          <a href="#services">Services</a>
          <a href="#solutions">Solutions</a>
          <a href="#industries">Industries</a>
          <a href="#process">Process</a>
          <a href="#about">About Us</a>
          <a href="#connect">Get in touch</a>
        </nav>
      </details>
    </div>
  </div>
</header>
    `;
  }
}

if (!customElements.get("ic-header")) {
  customElements.define("ic-header", IcHeader);
}
