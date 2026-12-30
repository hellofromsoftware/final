// Custom element: <ic-industries>
class IcIndustries extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<section class="section industries" id="industries">
  <div class="container">
    <div class="section-head">
      <h2>Industries We Serve</h2>
      <p class="muted">At Inficode Solutions, we build software solutions around domain-specific regulations,
        operational pain points, and your strategic goals. As a result, with our software development
        services, you get a safe, flexible product that drives your performance and brings returns.</p>
    </div>

    <div class="industries-grid">
      <article class="industry-card">
        <h3>Fintech &amp; Financial Services</h3>
        <p>High-quality software development services and solutions for digital banking, payments, lending,
          wealth management, financial analytics, fraud prevention, and customer self-service platforms.</p>
      </article>

      <article class="industry-card">
        <h3>Healthcare</h3>
        <p>HIPAA- and GDPR-compliant systems for patient engagement, telehealth, healthcare operations,
          medical data management, wellness platforms, and clinical workflows.</p>
      </article>

      <article class="industry-card">
        <h3>Construction</h3>
        <p>Custom software development solutions for project management, field operations, resource planning,
          documentation, equipment tracking, and team cooperation.</p>
      </article>

      <article class="industry-card">
        <h3>Transportation &amp; Logistics</h3>
        <p>Advanced systems for shipment tracking, fleet management, route optimization, warehouse
          operations, supply chain visibility, and logistics planning.</p>
      </article>

      <article class="industry-card">
        <h3>Automotive</h3>
        <p>Integration platforms for vehicle management, dealer operations, fleet services, customer portals,
          mobility platforms, and after-sales support.</p>
      </article>

      <article class="industry-card">
        <h3>Travel &amp; Hospitality</h3>
        <p>Booking platforms, customer portals, loyalty programs, travel management systems, digital guest
          experiences, and hospitality operations.</p>
      </article>

      <article class="industry-card">
        <h3>EdTech</h3>
        <p>Modern digital solutions for e-learning platforms, virtual classrooms, learning management
          systems, assessment tools, student engagement, and education management.</p>
      </article>

      <article class="industry-card">
        <h3>Insurance</h3>
        <p>Secure software development services for policy management, claims processing, underwriting,
          customer self-service, risk assessment, and insurance operations.</p>
      </article>

      <article class="industry-card">
        <h3>Retail &amp; E-Commerce</h3>
        <p>E-commerce platforms, customer portals, inventory management systems, omnichannel experiences,
          order management, and digital commerce solutions.</p>
      </article>
    </div>
  </div>
</section>
    `;
  }
}

if (!customElements.get("ic-industries")) {
  customElements.define("ic-industries", IcIndustries);
}
