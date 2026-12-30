// Custom element: <ic-who-we-are>
class IcWhoWeAre extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="who">
  <div class="container who-grid">
    <div>
      <span class="eyebrow" style="background: rgba(14,124,134,.12); color: var(--green);">Who we are</span>
      <h2>Technology that solves real problems.</h2>
    </div>
    <p class="who-copy">
      We are a software services company dedicated to helping businesses turn ideas into powerful,
      reliable, and scalable digital solutions. Our team combines technology expertise, creative thinking,
      and a deep understanding of business needs to deliver solutions that make a real impact. From custom
      software development and web and mobile applications to cloud solutions, system integration, and
      ongoing technology support, we work closely with our clients at every stage of their digital journey.
      We believe great technology is more than just code — it should solve real problems, improve efficiency,
      create better experiences, and help businesses grow. With a commitment to quality, innovation,
      transparency, and long-term partnerships, we strive to be a <strong>trusted technology partner</strong>
      for businesses of all sizes.
    </p>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-who-we-are")) {
  customElements.define("ic-who-we-are", IcWhoWeAre);
}
