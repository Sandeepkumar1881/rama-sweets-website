function Menu() {
  return (
    <div className="page">
      <section className="container">
        <h2>Menu &amp; Signature Vegetarian Specials</h2>
        <p className="section-intro">
          Our kitchen focuses on fresh, pure-veg North Indian dishes, tandoori
          starters and snacks that work for both daily meals and special
          evenings out. Prices are designed to stay friendly for Khunti locals,
          with an average spend of ₹200&ndash;400 per person.
        </p>
        <div className="split-grid">
          <div className="card">
            <h3>Tandoor &amp; Starters</h3>
            <p>Perfect for sharing or starting your meal.</p>
            <ul>
              <li>Malai Soya Chaap</li>
              <li>Tandoori Soya Chaap</li>
              <li>Hara Bhara Kabab</li>
              <li>Hariyali Kabab</li>
              <li>Vegetable Seekh Kabab</li>
              <li>Stuffed Tandoori Aloo</li>
              <li>Veg Tandoori Platter</li>
              <li>Crispy veg starters and cutlets</li>
            </ul>
          </div>
          <div className="card">
            <h3>Main Course &amp; Combos</h3>
            <p>Simple, satisfying North Indian vegetarian gravies and meals.</p>
            <ul>
              <li>North Indian vegetable gravies with fresh rotis</li>
              <li>Paneer-based gravies and seasonal sabzis</li>
              <li>Dal, rice and simple homely curries</li>
              <li>Everyday veg thalis and combo plates</li>
            </ul>
          </div>
        </div>

        <div className="section">
          <div className="split-grid">
            <div className="card">
              <h3>Coolers, Shakes &amp; Sweets</h3>
              <p>Finish your meal with something chilled or something sweet.</p>
              <ul>
                <li>Seasonal mocktails and coolers</li>
                <li>Milkshakes and flavoured lassis</li>
                <li>Classic Indian sweets from our sweets counter</li>
                <li>Festival-special mithai boxes available on request</li>
              </ul>
            </div>
            <div className="card">
              <h3>Ready to Order?</h3>
              <p>
                You can walk in, call ahead to keep a table ready, or use your
                preferred food delivery app to order online from Rama Sweets
                &amp; Restaurant.
              </p>
              <ul>
                <li>Call us for today&apos;s recommendations and offers</li>
                <li>Ask about options for small parties and office orders</li>
                <li>Order online from popular delivery platforms</li>
              </ul>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a href="tel:8789204117" className="btn btn-primary">
                  Call 8789204117
                </a>
                <a
                  href="https://www.google.com/search?q=Rama+Sweets+%26+Restaurant+Khunti+online+order"
                  target="_blank"
                  rel="noopener"
                  className="btn btn-secondary"
                >
                  Find Us on Delivery Apps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Menu

