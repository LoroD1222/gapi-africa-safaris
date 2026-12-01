import Image from "next/image";

export default function SiteHeader({ page }: { page?: "offer" | "itineraries" }) {
  return (
    <header className={`hero__header${page === "offer" ? "" : " site-header--standalone"}`}>
      <a href="/" aria-current={page === "offer" ? "page" : undefined}>
        <Image className="hero__logo" src="/images/gapi-logo.png" alt="GAPI Africa Safaris home" width={110} height={78} />
      </a>
      <nav className="hero__header-actions" aria-label="Main navigation">
        <a className="itineraries-nav-link" href="/itineraries" aria-label="Our itineraries" aria-current={page === "itineraries" ? "page" : undefined}><span><span className="site-header__our">Our </span>itineraries</span></a>
        <a className="contact-link contact-link--hero" href="https://wa.me/255755002863" target="_blank" rel="noreferrer" aria-label="Chat with GAPI Africa Safaris on WhatsApp">
          <img src="/icons/hero-4.svg" alt="" width={18} height={18} />
          <span>WhatsApp +255 755 002 863</span>
        </a>
        <a className="button button--primary site-header__quote" aria-label="Get My Free Quote" href={page === "offer" ? "#quote" : "/#quote"}>
          <span className="site-header__quote-full">Get My Free Quote</span>
          <span className="site-header__quote-short">Free quote</span>
          <img src="/icons/hero-3.svg" alt="" width={18} height={18} />
        </a>
      </nav>
    </header>
  );
}
