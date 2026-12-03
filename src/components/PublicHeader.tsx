export default function PublicHeader() {
  return (
    <header className="home-topbar" role="banner">
      <a className="home-wordmark" href="#home">
        <img className="brand-logo" src="/hut-logo.png" alt="" />Drophut
      </a>
      <nav className="home-navigation" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#how-it-works">How it works</a>
        <a href="#drophut-numbers">Our numbers</a>
      </nav>
    </header>
  );
}
