const ITEMS = [
  { year: 'TA 3018', text: 'Set forth on the path of code.' },
  { year: 'TA 3019', text: 'Shipped production apps across realms.' },
  { year: 'FoA 1', text: 'Led a fellowship of engineers.' },
  { year: 'FoA 3', text: 'Optimized performance, banished memory wraiths.' }
];

export default function Timeline() {
  return (
    <section id="timeline" className="section" aria-label="Journey Timeline">
      <div className="container">
        <h2>Journey Through Middle‑Code</h2>
        <ol className="timeline">
          {ITEMS.map((i) => (
            <li key={i.year} className="timeline-item">
              <strong style={{ marginRight: 8 }}>{i.year}</strong>
              <span>{i.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
