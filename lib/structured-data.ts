import { cantina, mapAddress } from '../content/cantina';
import { menu } from '../content/menu';
import { mapSearchUrl } from './maps';
import { absoluteUrl } from './paths';

/** schema.org Restaurant for search engines and maps. Built from the same content as the pages. */
export function cantinaStructuredData() {
  const url = absoluteUrl('/');
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: cantina.name,
    description: cantina.introduction,
    ...(url ? { url, hasMenu: absoluteUrl('/menu/') } : {}),
    email: cantina.email,
    ...(cantina.phone ? { telephone: cantina.phone } : {}),
    servesCuisine: 'Mexican',
    // Walk-ins only; groups send an enquiry.
    acceptsReservations: false,
    priceRange: '$$',
    currenciesAccepted: menu.currency,
    ...(mapAddress ? {
      address: {
        '@type': 'PostalAddress',
        ...(cantina.address.street ? { streetAddress: cantina.address.street } : {}),
        ...(cantina.address.locality ? { addressLocality: cantina.address.locality } : {}),
        ...(cantina.address.region ? { addressRegion: cantina.address.region } : {}),
        ...(cantina.address.postalCode ? { postalCode: cantina.address.postalCode } : {}),
        ...(cantina.address.country ? { addressCountry: cantina.address.country } : {}),
      },
      hasMap: mapSearchUrl(mapAddress),
    } : {}),
    ...(cantina.hours.length ? {
      openingHoursSpecification: cantina.hours.flatMap(entry => entry.services.map(service => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${entry.day}`,
        opens: service.opens,
        closes: service.closes,
      }))),
    } : {}),
    sameAs: cantina.links.filter(link => link.url.trim()).map(link => link.url),
  };
}

/** JSON for an inline <script type="application/ld+json">, safe against closing the script tag. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
