function Visit() {
  return (
    <div className="page">
      <section className="container split-grid">
        <div>
          <h2>Visit Rama Sweets &amp; Restaurant</h2>
          <p className="section-intro">
            We are located at Badri Chowk in Khunti, a short walk from Royal
            Singh Place and Hanuman Mandir. Call ahead if you are visiting with
            a group in the busy evening hours.
          </p>
          <p>
            <strong>Address</strong>
            <br />
            Badri Chowk, Jojo Toli,
            <br />
            Khunti, Jharkhand 835210
          </p>
          <p>
            <strong>Landmark</strong>
            <br />
            Near Royal Singh Place / Near Hanuman Mandir
          </p>
          <dl className="info-list">
            <div>
              <dt>Opening Time</dt>
              <dd>Every day from 8:00 AM</dd>
            </div>
            <div>
              <dt>Price Range</dt>
              <dd>₹200&ndash;400 per person</dd>
            </div>
            <div>
              <dt>Contact</dt>
              <dd>
                <a href="tel:8789204117">8789204117</a>
              </dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd>Dine-in · Order Online</dd>
            </div>
          </dl>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="tel:8789204117" className="btn btn-primary">
              Call Now for Reservation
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
          <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
            <strong>Tip:</strong> Evenings are popular with families and
            friends. A quick call before you start keeps your table ready and
            reduces your waiting time.
          </p>
        </div>

        <div>
          <div className="map-card">
            <iframe
              title="Rama Sweets & Restaurant on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Rama+Sweets+%26+Restaurant,+Badri+Chowk,+Khunti,+Jharkhand&output=embed"
            ></iframe>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rama+Sweets+%26+Restaurant,+Badri+Chowk,+Khunti,+Jharkhand"
              target="_blank"
              rel="noopener"
              className="map-link"
            >
              Start Directions in Google Maps
            </a>
          </div>

          <div className="section">
            <div className="card">
              <h3>Quick Reservation Form</h3>
              <p style={{ marginBottom: '0.9rem' }}>
                Prefer sharing details instead of calling? Use this form layout
                if you integrate it with your preferred enquiry system.
              </p>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  alert('Thank you! Please call 8789204117 to confirm your booking.')
                }}
              >
                <div style={{ display: 'grid', gap: '0.65rem' }}>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    style={{ padding: '0.55rem 0.7rem', borderRadius: 8, border: '1px solid #d1d5db' }}
                  />
                  <input
                    type="tel"
                    placeholder="Mobile number"
                    required
                    style={{ padding: '0.55rem 0.7rem', borderRadius: 8, border: '1px solid #d1d5db' }}
                  />
                  <input
                    type="number"
                    min="1"
                    max="30"
                    placeholder="Guests (e.g. 4)"
                    style={{ padding: '0.55rem 0.7rem', borderRadius: 8, border: '1px solid #d1d5db' }}
                  />
                  <textarea
                    rows="3"
                    placeholder="Preferred date & time, any special requests"
                    style={{ padding: '0.55rem 0.7rem', borderRadius: 8, border: '1px solid #d1d5db', resize: 'vertical' }}
                  ></textarea>
                  <button type="submit" className="btn btn-secondary">
                    Submit &amp; We&apos;ll Call You
                  </button>
                </div>
              </form>
              <p style={{ marginTop: '0.8rem', fontSize: '0.8rem', color: '#6b7280' }}>
                This demo form does not send data yet. Connect it to WhatsApp,
                email or your CRM when you are ready.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Visit

