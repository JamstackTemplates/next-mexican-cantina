import { cantina, mapAddress } from '../content/cantina';
import { mapEmbedUrl } from '../lib/maps';

/**
 * Google Maps embed for the cantina's address. Lazy-loaded, so pages only contact Google when
 * the map scrolls into view. Dark mode softens the map with --map-filter (tailwind.input.css).
 */
export function GoogleMap({ className = '' }: { className?: string }) {
  if (!mapAddress) return null;
  return (
    <div className={`map ${className}`}>
      <iframe
        src={mapEmbedUrl(mapAddress)}
        title={`Map showing ${cantina.name} at ${mapAddress}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
