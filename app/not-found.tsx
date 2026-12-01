import SiteHeader from "@/components/SiteHeader";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found" id="main-content">
        <p className="eyebrow eyebrow--light">404 · Trail not found</p>
        <h1>This path wandered off the map.</h1>
        <p>The page you’re looking for is not here. Return to the safari offer or ask our Arusha team for help.</p>
        <div className="not-found__actions">
          <Link className="button button--primary" href="/">Back to the safari offer</Link>
          <a className="button button--light" href="https://wa.me/255755002863" target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
      </main>
    </>
  );
}
