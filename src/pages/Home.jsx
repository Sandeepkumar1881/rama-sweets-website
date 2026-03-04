function Home() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-layout">
          <div>
            <h2>Pure Veg Dining in the Heart of Khunti</h2>
            <p>
              Hygienic, affordable vegetarian food with a warm family-friendly
              ambiance. Rama Sweets &amp; Restaurant is a trusted local choice
              at Badri Chowk for daily meals, evenings out and small
              celebrations.
            </p>
            <div className="pill-row">
              <span className="pill">4.2★ rating · 26 reviews</span>
              <span className="pill">100% Pure Vegetarian</span>
              <span className="pill">₹200–400 per person</span>
              <span className="pill">Typical visit: 10–45 minutes</span>
            </div>
            <div className="hero-cta-row">
              <a href="tel:8789204117" className="btn btn-primary">
                Tap to Call &amp; Reserve
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rama+Sweets+%26+Restaurant,+Badri+Chowk,+Khunti,+Jharkhand"
                target="_blank"
                rel="noopener"
                className="btn btn-outline"
              >
                Get Directions
              </a>
            </div>
            <p className="hero-meta">
              Evenings are busiest &mdash; call ahead for families, birthdays
              and office outings.
            </p>
          </div>
          <div>
            <div className="hero-main-img">
              <img
                src="/assets/khadi_chawal-6bec0dd4-c372-4fac-8bc5-dfc618558b9a.png"
                alt="North Indian veg thali at Rama Sweets & Restaurant"
              />
            </div>
            <div className="hero-thumbs">
              <img
                src="/assets/bread_cutlet-caede1dc-bbe2-440c-b669-8bc7c156cabe.png"
                alt="Crispy vegetarian starters"
              />
              <img
                src="/assets/chowmin-eff8f811-d730-4c67-8f68-ad903347cb1c.png"
                alt="Veg chowmein and starter platter"
              />
              <img
                src="/assets/lemon_juice-4ea433bd-6cfd-4988-af0a-dfda4e6fae94.png"
                alt="Refreshing lemon drink at Rama Sweets & Restaurant"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div className="card">
            <h3>Trusted by Khunti&apos;s Vegetarian Diners</h3>
            <p>
              Rama Sweets &amp; Restaurant is known locally for consistent food
              quality, friendly staff behaviour and on-time service. Guests
              visit us regularly for everything from quick lunches to family
              dinners.
            </p>
            <ul>
              <li>4.2★ rating based on 26 verified reviews</li>
              <li>32+ real customer photos shared online</li>
              <li>Frequently visited during evening hours</li>
              <li>Clean tables, neat service and hygienic kitchen practices</li>
              <li>Affordable pricing for regular visits and group outings</li>
            </ul>
          </div>
          <div className="card">
            <h3>What You Can Expect</h3>
            <ul>
              <li>100% Pure Veg North Indian and tandoori preparations</li>
              <li>Comfortable seating for individuals, families and small groups</li>
              <li>Starters like Hara Bhara Kabab, Hariyali Kabab and veg seekh</li>
              <li>Soya chaap varieties and stuffed tandoori aloo from the tandoor</li>
              <li>Quick service &mdash; typical dining time is 10–45 minutes</li>
            </ul>
            <div style={{ marginTop: '1rem' }}>
              <a href="tel:8789204117" className="btn btn-secondary">
                Call Now for Today&apos;s Specials
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home

