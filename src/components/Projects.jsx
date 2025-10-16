const PROJECTS = [
  {
    title: 'Palantír Dashboard',
    desc: 'Real-time observability portal with WebSockets and charts.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1520975682031-a62b5260d97f?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Rivendell UI Kit',
    desc: 'Elegant component library themed for elven grace.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2068&auto=format&fit=crop'
  },
  {
    title: 'Mithril API',
    desc: 'Fast, type-safe backend forged with TypeScript and tRPC.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2062&auto=format&fit=crop'
  },
  {
    title: 'Shire Planner',
    desc: 'Task and habit tracker with delightful animations.',
    link: '#',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=2067&auto=format&fit=crop'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section" aria-label="Projects">
      <div className="container">
        <h2>Featured Quests</h2>
        <div className="grid">
          {PROJECTS.map((p) => (
            <a key={p.title} href={p.link} className="parchment card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ borderRadius: 6, overflow: 'hidden', marginBottom: 10 }}>
                <img src={p.image} alt="" style={{ width: '100%', display: 'block', aspectRatio: '16/9', objectFit: 'cover' }} />
              </div>
              <h3 style={{ margin: '0 0 6px' }}>{p.title}</h3>
              <p style={{ margin: 0, opacity: 0.85 }}>{p.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
