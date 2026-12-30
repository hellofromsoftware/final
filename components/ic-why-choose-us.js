// Custom element: <ic-why-choose-us>
class IcWhyChooseUs extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section why">
  <div class="container why-grid">
    <div class="why-intro">
      <span class="eyebrow" style="background: rgba(14,124,134,.12); color: var(--green);">Why choose us</span>
      <h2>Built on trust, delivered with care.</h2>
      <p>We combine modern engineering with a clear understanding of your business — so every release moves
        you closer to your goals.</p>
    </div>

    <div class="why-list">
      <article class="why-item">
        <span class="why-num">01</span>
        <div>
          <h3>Business-Focused Solutions</h3>
          <p>We understand your business goals and develop technology around your requirements.</p>
        </div>
      </article>

      <article class="why-item">
        <span class="why-num">02</span>
        <div>
          <h3>Modern Technology</h3>
          <p>We use contemporary development approaches to create scalable and future-ready solutions.</p>
        </div>
      </article>

      <article class="why-item">
        <span class="why-num">03</span>
        <div>
          <h3>Quality &amp; Reliability</h3>
          <p>Our focus is on delivering stable, secure, and user-friendly software.</p>
        </div>
      </article>

      <article class="why-item">
        <span class="why-num">04</span>
        <div>
          <h3>Flexible Solutions</h3>
          <p>From startups to established businesses, our solutions can be tailored to different business
            needs.</p>
        </div>
      </article>

      <article class="why-item">
        <span class="why-num">05</span>
        <div>
          <h3>Long-Term Support</h3>
          <p>We provide ongoing technical assistance to help your digital solutions grow with your
            business.</p>
        </div>
      </article>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-why-choose-us")) {
  customElements.define("ic-why-choose-us", IcWhyChooseUs);
}
