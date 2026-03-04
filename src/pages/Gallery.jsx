function Gallery() {
  return (
    <div className="page">
      <section className="container">
        <h2>Photos, Ambiance &amp; Guest Impressions</h2>
        <p className="section-intro">
          Real food, real guests, real evenings out in Khunti. Get a feel for
          the dishes, drinks and comfortable interiors before you visit Rama
          Sweets &amp; Restaurant.
        </p>
        <div className="gallery-grid">
          <figure>
            <img
              src="/assets/cutlet-a9a3fb84-6820-4e06-9cdd-b85eddb5d006.png"
              alt="Veg cutlet and starter platter"
            />
          </figure>
          <figure>
            <img
              src="/assets/cocktail-20d29f9e-1186-4699-a91b-30afef80e276.png"
              alt="Refreshing mocktail in the dining area"
            />
          </figure>
          <figure>
            <img
              src="/assets/beverage-8046404e-42a3-43a1-8759-33b4e0c2277f.png"
              alt="Assorted milkshakes at Rama Sweets & Restaurant"
            />
          </figure>
          <figure>
            <img
              src="/assets/chocolate_milk_shake-d6e1d0a3-ce0e-4310-b307-09e439566775.png"
              alt="Chocolate milkshake"
            />
          </figure>
          <figure>
            <img
              src="/assets/sweets_counter-c1b2d95a-4e26-4c03-8987-594029aaa5a1.png"
              alt="Sweets counter filled with Indian mithai"
            />
          </figure>
          <figure>
            <img
              src="/assets/2025-10-09-89e916fb-a4f6-402f-bd55-bc7ad84102f4.png"
              alt="Restaurant front lit up in the evening"
            />
          </figure>
        </div>
        <div className="section">
          <div className="split-grid">
            <div className="card">
              <h3>Why Guests Keep Coming Back</h3>
              <ul>
                <li>4.2★ rating from 26 verified reviews</li>
                <li>Frequently visited in the evenings by families and friends</li>
                <li>Friendly staff and attentive service</li>
                <li>Clean, comfortable seating with modern interiors</li>
                <li>Food served hot, with minimal waiting time</li>
              </ul>
            </div>
            <div className="card">
              <h3>Plan Your Next Visit</h3>
              <p>
                Whether it&apos;s a casual dinner, after-office catch-up or a
                small celebration, Rama Sweets &amp; Restaurant offers a
                reliable veg option for everyone in and around Khunti.
              </p>
              <div className="badge-row" style={{ marginBottom: '1rem' }}>
                <span className="badge">100% Pure Veg</span>
                <span className="badge">Family Friendly</span>
                <span className="badge">Hygienic Kitchen</span>
                <span className="badge">Affordable Pricing</span>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href="tel:8789204117" className="btn btn-primary">
                  Call to Book a Table
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Rama+Sweets+%26+Restaurant,+Badri+Chowk,+Khunti,+Jharkhand"
                  target="_blank"
                  rel="noopener"
                  className="btn btn-secondary"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery

