export default function Footer() {
  return (
    <footer>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <small>© {new Date().getFullYear()} Portfolio of the Ring</small>
        <a href="#top" style={{ textDecoration: 'none' }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
