// Custom element: <ic-process>
class IcProcess extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section process" id="process">
  <div class="container">
    <div class="section-head">
      <h2>How We Work</h2>
      <p class="muted">Here is how we scale your brand.</p>
    </div>

    <div class="steps-grid">
      <article class="step-card">
        <span class="step-num" aria-hidden="true">01</span>
        <h3>Discover</h3>
        <span class="step-tag">Step 1</span>
        <p>We immerse ourselves in your business, users, and goals to define what success looks like.</p>
      </article>

      <article class="step-card">
        <span class="step-num" aria-hidden="true">02</span>
        <h3>Design</h3>
        <span class="step-tag">Step 2</span>
        <p>Rapid prototyping and design sprints turn ideas into clickable, testable experiences.</p>
      </article>

      <article class="step-card">
        <span class="step-num" aria-hidden="true">03</span>
        <h3>Build</h3>
        <span class="step-tag">Step 3</span>
        <p>Cross-functional pods ship production-grade code in weekly iterations you can see.</p>
      </article>

      <article class="step-card">
        <span class="step-num" aria-hidden="true">04</span>
        <h3>Scale</h3>
        <span class="step-tag">Step 4</span>
        <p>Ongoing optimization, monitoring, and growth engineering after launch.</p>
      </article>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-process")) {
  customElements.define("ic-process", IcProcess);
}
