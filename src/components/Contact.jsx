export default function Contact() {
  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <h2>Send a Missive</h2>
        <form className="parchment card" onSubmit={(e) => e.preventDefault()}>
          <div style={{ display: 'grid', gap: 12 }}>
            <label>
              <span style={{ display: 'block', marginBottom: 6 }}>Your Name</span>
              <input name="name" type="text" required style={inputStyle} placeholder="Aragorn, son of Arathorn" />
            </label>
            <label>
              <span style={{ display: 'block', marginBottom: 6 }}>Your Email</span>
              <input name="email" type="email" required style={inputStyle} placeholder="strider@gondor.gov" />
            </label>
            <label>
              <span style={{ display: 'block', marginBottom: 6 }}>Message</span>
              <textarea name="message" rows={5} required style={inputStyle} placeholder="Speak friend and enter..." />
            </label>
            <button className="cta" type="submit" style={{ alignSelf: 'start' }}>Send Raven</button>
          </div>
        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 6,
  border: '1px solid rgba(0,0,0,0.15)',
  background: '#fffdf6'
};
