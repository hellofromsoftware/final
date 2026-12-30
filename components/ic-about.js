// Custom element: <ic-about>
class IcAbout extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section about" id="about">
  <div class="container about-grid">
    <div class="about-photo">
      <img src="team-collaboration.jpg" alt="Inficode Solutions team collaborating around a table">
      <span class="about-badge"><span class="dot"></span> Your technology partner</span>
    </div>

    <div>
      <div class="about-block">
        <span class="eyebrow" style="background: rgba(14,124,134,.12); color: var(--green);">About us</span>
        <h2 style="margin-top: 18px; font-size: clamp(30px, 3.4vw, 40px);">Turning ideas into reality.</h2>
        <p>At Inficode Solutions, we understand the impact of cutting-edge software in enhancing your business
          operations. Our dedicated team of software experts is committed to delivering exceptional results,
          working hand-in-hand with you to turn your ideas into reality. From the initial brainstorming
          session to the final deployment, we emphasize quality and creativity, ensuring every aspect of your
          software solution meets and exceeds your expectations. Whether you require a robust application, a
          streamlined workflow, or a comprehensive software suite, we’re here to bring your vision to life.</p>
      </div>

      <div class="about-block">
        <h3>Mission</h3>
        <p>We are driven by the belief that technology should serve humanity. Our mission is to create
          software solutions that not only address current challenges but also anticipate future needs,
          making the world a better place through innovation.</p>
      </div>

      <div class="about-block">
        <h3>Vision</h3>
        <p>To become a global leader in software solutions, transforming how people live, work, and interact
          with technology. We envision a future where our products touch millions of lives across the globe.</p>
      </div>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-about")) {
  customElements.define("ic-about", IcAbout);
}
