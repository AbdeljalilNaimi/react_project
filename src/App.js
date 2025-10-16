import React from 'react';

function Header() {
  return (
    <header className="panel" style={{ position: 'sticky', top: 0, zIndex: 50, backdropFilter: 'blur(6px)', marginBottom: '2rem' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0' }}>
        <div className="title-script" style={{ fontSize: '1.25rem' }}>One Portfolio to Rule Them All</div>
        <nav style={{ display: 'flex', gap: '1rem' }}>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="panel" style={{ marginTop: '3rem' }}>
      <div className="container" style={{ padding: '1rem 0', textAlign: 'center', color: 'var(--mist)' }}>
        <div className="ring-divider" />
        <small>
          Crafted in the forges of React • {new Date().getFullYear()} • May your code never pass into shadow
        </small>
      </div>
    </footer>
  );
}

function Hero() {
  return (
    <section className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="grid grid-2" style={{ alignItems: 'center' }}>
        <div>
          <h1 className="title-script" style={{ fontSize: '3rem', lineHeight: 1.1 }}>A Developer of the Third Age</h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--mist)' }}>
            I build resilient web realms, from the Shire of prototypes to the
            peaks of production Mordor. Full‑stack, performance‑minded, fellowship‑driven.
          </p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem' }}>
            <a className="btn" href="#projects">View Quests</a>
            <a className="btn" href="#contact">Send a Raven</a>
          </div>
        </div>
        <div className="panel" style={{ padding: '1rem' }}>
          <img
            src="https://images.unsplash.com/photo-1543333995-a78aea2eee50?q=80&w=1470&auto=format&fit=crop"
            alt="Misty mountains"
            style={{ width: '100%', borderRadius: '8px' }}
          />
        </div>
      </div>
      <div className="ring-divider" />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container">
      <h2 className="title-script" style={{ fontSize: '1.75rem' }}>About the Bearer</h2>
      <div className="panel" style={{ padding: '1rem', marginTop: '0.5rem' }}>
        <p>
          Greetings, traveler. I am a software craftsman who favors clear APIs, accessible interfaces,
          and maintainable architectures. I speak the tongues of React, Node, and their many allies.
        </p>
      </div>
    </section>
  );
}

function Projects() {
  const quests = [
    { title: 'Palantír', desc: 'Real‑time observability dashboard with websockets and charts.' },
    { title: 'Rivendell UI', desc: 'Component library with theming and a11y baked in.' },
    { title: 'Mines of Moria Crawler', desc: 'Procedural dungeon generator and pathfinder.' },
  ];
  return (
    <section id="projects" className="container" style={{ marginTop: '2rem' }}>
      <h2 className="title-script" style={{ fontSize: '1.75rem' }}>Quests Undertaken</h2>
      <div className="grid grid-3" style={{ marginTop: '0.75rem' }}>
        {quests.map((q) => (
          <article key={q.title} className="panel" style={{ padding: '1rem' }}>
            <h3 className="title-script" style={{ marginTop: 0 }}>{q.title}</h3>
            <p style={{ color: 'var(--mist)' }}>{q.desc}</p>
            <button className="btn">Read the Chronicle</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  const skills = [
    'React & TypeScript', 'Node.js & Express', 'Performance & Web Vitals', 'Testing (Jest, RTL)', 'CI/CD & Docker'
  ];
  return (
    <section id="skills" className="container" style={{ marginTop: '2rem' }}>
      <h2 className="title-script" style={{ fontSize: '1.75rem' }}>Tools of the Trade</h2>
      <div className="panel" style={{ padding: '1rem', marginTop: '0.5rem' }}>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.5rem', paddingLeft: '1rem' }}>
          {skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container" style={{ marginTop: '2rem' }}>
      <h2 className="title-script" style={{ fontSize: '1.75rem' }}>Speak, Friend, and Enter</h2>
      <form className="panel" style={{ padding: '1rem', marginTop: '0.5rem', display: 'grid', gap: '0.75rem' }} onSubmit={(e) => e.preventDefault()}>
        <input placeholder="Your Name" style={inputStyle} />
        <input placeholder="Your Email" type="email" style={inputStyle} />
        <textarea placeholder="Your Message" rows={4} style={inputStyle} />
        <button className="btn" type="submit">Send Message</button>
      </form>
    </section>
  );
}

const inputStyle = {
  padding: '0.65rem 0.75rem',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(200, 164, 77, 0.25)',
  borderRadius: 6,
  color: 'var(--parchment)'
};

function App() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
