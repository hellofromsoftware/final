// Custom element: <ic-footer>
class IcFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand brand-light" href="#" aria-label="Inficode Solutions home">
          <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span class="brand-word">Inficode <span>Solutions</span></span>
        </a>
        <p>Helping businesses innovate through custom technology. Transforming ideas into high-performance
          digital products.</p>
      </div>

      <div class="footer-links">
        <div>
          <h3>Company</h3>
          <a href="#services">Services</a>
          <a href="#solutions">Solutions</a>
          <a href="#industries">Industries</a>
          <a href="#process">Process</a>
          <a href="#about">About Us</a>
        </div>

        <div>
          <h3>Contact</h3>
          <a href="mailto:mailtous@inficodesolutions.com">mailtous@inficodesolutions.com</a>
          <a href="tel:+919674051222">+91 96740 51222</a>
          <a href="mailto:mailtous@inficodesolutions.com">Start a project</a>
        </div>

        <div>
          <h3>Support</h3>
          <a href="mailto:mailtous@inficodesolutions.com">Get in touch</a>
          <a href="#process">How we work</a>
          <a href="#about">Mission &amp; vision</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© All rights reserved by <strong>Inficode Solutions</strong></span>
    </div>
  </div>
</footer>
    `;
  }
}

if (!customElements.get("ic-footer")) {
  customElements.define("ic-footer", IcFooter);
}
