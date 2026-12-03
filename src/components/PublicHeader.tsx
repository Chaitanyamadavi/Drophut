const PAGES = [
  { id: "home", label: "Home", href: "/" },
  { id: "how", label: "How it works", href: "/how-it-works/" },
  { id: "numbers", label: "Our numbers", href: "/numbers/" },
] as const;

export type PublicPage = (typeof PAGES)[number]["id"];

export default function PublicHeader({ page }: { page: PublicPage }) {
  return (
    <header className="home-topbar">
      <a className="home-wordmark" href="/">
        <img className="brand-logo" src="/hut-logo.png" alt="" />Drophut
      </a>
      <nav className="home-navigation" aria-label="Main navigation">
        {PAGES.map(({ id, label, href }) => (
          <a key={id} href={href} aria-current={id === page ? "page" : undefined}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
