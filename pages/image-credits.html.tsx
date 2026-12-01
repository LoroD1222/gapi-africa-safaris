import Head from "next/head";
import SiteHeader from "@/components/SiteHeader";

export default function ImageCredits() {
  return (
    <>
      <Head>
        <title>Image credits | GAPI Africa Safaris</title>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <SiteHeader />
      <main className="image-credits">
        <a href="/#stay">Back to accommodation styles</a>
        <h1>Image credits</h1>
        <p>These photos illustrate accommodation styles, not confirmed hotels, amenities or availability. Your personalized quote will confirm your accommodation. The photographers and properties shown do not endorse this website.</p>
        <section id="comfort-safari">
          <h2>Comfort safari example</h2>
          <p><a href="https://commons.wikimedia.org/wiki/File:Ikoma_Tented_Camp_-_panoramio.jpg">Ikoma Tented Camp</a>, photographed by Banja-Frans Mulder on 3 September 2009. Licensed under <a href="https://creativecommons.org/licenses/by/3.0/">Creative Commons Attribution 3.0 Unported</a>.</p>
          <p>Resized and converted to WebP for this website. The displayed crop changes with the screen size.</p>
        </section>
        <section id="luxury-safari">
          <h2>Luxury safari example</h2>
          <p><a href="https://unsplash.com/photos/a-pool-with-a-patio-and-chairs-Ti9XCg6QOn4">Lodge at Serengeti National Park, Tanzania</a>, by <a href="https://unsplash.com/@uzuri_safaris_tanzania">Uzuri Safaris Tanzania</a> on Unsplash. Used under the <a href="https://unsplash.com/license">Unsplash License</a>.</p>
          <p>Resized and converted to WebP for this website. The displayed crop changes with the screen size.</p>
        </section>
        <section>
          <h2>Supplied design photographs</h2>
          <p>The Premium examples and the Zanzibar examples reuse the photographs supplied with the GAPI design. The Comfort and Luxury Zanzibar files are optimized versions of page-image-5.jpg and page-image-16.jpg respectively.</p>
        </section>
        <section id="itineraries">
          <h2>Itinerary destination photographs</h2>
          <p>The destination photographs were downloaded from the existing <a href="https://gapiafricasafaris.com/all-itineraries/">GAPI Africa Safaris itinerary collection</a> at the site owner's request. They have been resized and converted to WebP. Original asset URLs are recorded in the project's itinerary source manifest.</p>
          <p>The Kilimanjaro mountain-camp example uses <a href="https://commons.wikimedia.org/wiki/File:Camp_on_Lemosho.jpg">Camp on Lemosho</a> by Lemosho.net, released into the public domain. It has been resized, cropped and converted to WebP.</p>
          <p>Destination and accommodation photographs are illustrative. They do not guarantee particular wildlife sightings, a specific view or a named hotel.</p>
          <p><a href="/itineraries">Explore GAPI itineraries</a></p>
        </section>
      </main>
    </>
  );
}
