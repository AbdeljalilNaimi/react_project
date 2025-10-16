export default function Header() {
  return (
    <header className="navbar" id="top">
      <div className="container inner">
        <a href="#top" className="ring-logo" aria-label="Home">
          <span className="ring" aria-hidden="true"></span>
          <span>Portfolio of the Ring</span>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#timeline">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
