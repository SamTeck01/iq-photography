import { Hero } from "@/components/Hero";
import { Studio } from "@/components/Studio";
import { Gallery } from "@/components/Gallery";
import { Sessions } from "@/components/Sessions";
import { Reviews } from "@/components/Reviews";
import { Closing } from "@/components/Closing";
import { Footer } from "@/components/Footer";
import { WhatsAppBar } from "@/components/WhatsAppBar";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PhotographyBusiness",
  name: site.name,
  url: site.url,
  image: `${site.url}/og.jpg`,
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: `${site.address.area}, ${site.address.city}`,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "18:00",
  }],
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count },
  sameAs: [site.instagram.url],
};

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <main>
        <Hero />
        <Studio />
        <Gallery />
        <Sessions />
        <Reviews />
        <Closing />
      </main>
      <Footer />
      <WhatsAppBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
