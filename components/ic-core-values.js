// Custom element: <ic-core-values>
class IcCoreValues extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section core-values">
  <div class="container">
    <div class="section-head">
      <h2>Our Core Values</h2>
    </div>

    <div class="values-grid">
      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Customer First</h3>
        <p>We understand our clients’ goals and build solutions that create real business value.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Innovation</h3>
        <p>We embrace new ideas, technologies, and better ways of solving problems.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Ownership</h3>
        <p>We take responsibility for our work, commitments, and outcomes.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Continuous Learning</h3>
        <p>We constantly improve our skills, processes, and knowledge to stay ahead.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Excellence</h3>
        <p>We hold ourselves to high standards in technology, quality, and service.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Integrity</h3>
        <p>We act with honesty, transparency, and accountability in everything we do.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Collaboration</h3>
        <p>We believe the best solutions come from teamwork, communication, and mutual respect.</p>
      </article>

      <article class="value-card">
        <span class="value-check"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <h3>Security &amp; Reliability</h3>
        <p>We build dependable, scalable, and secure solutions our customers can trust.</p>
      </article>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-core-values")) {
  customElements.define("ic-core-values", IcCoreValues);
}
