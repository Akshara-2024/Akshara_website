import { fullAddress, site } from "@/content/site";

/** schema.org Preschool + LocalBusiness for Google rich results. */
export function schoolJsonLd() {
  const hours =
    site.hours.schemaDays.length > 0
      ? [
          { "@type": "OpeningHoursSpecification", dayOfWeek: site.hours.schemaDays, opens: site.hours.daycare.opens, closes: site.hours.daycare.closes },
        ]
      : undefined;
  return {
    "@context": "https://schema.org",
    "@type": ["Preschool", "LocalBusiness"],
    "@id": `${site.url}/#school`,
    name: site.fullName,
    alternateName: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/logo-256.png`,
    image: `${site.url}/opengraph-image.jpg`,
    telephone: site.contact.phones[0].tel,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: `${site.address.area}, ${site.address.city}`,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    hasMap: site.map.link,
    areaServed: `${site.address.area}, ${site.address.city}`,
    ...(hours ? { openingHoursSpecification: hours } : {}),
    sameAs: Object.values(site.social).filter(Boolean),
    knowsAbout: ["Montessori education", "Play school", "Daycare", "After-school activities", "Tuition"],
    // full address string for convenience in other schema blocks
    disambiguatingDescription: fullAddress(),
  };
}
