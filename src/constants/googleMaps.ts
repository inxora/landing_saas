/** Coordenadas oficina INXORA (Lima) — mismas que en Google Maps. */
export const INXORA_LAT = -12.049784;
export const INXORA_LNG = -77.080366;

/** Enlace a la ficha del lugar (nueva pestaña). */
export const INXORA_GOOGLE_MAPS_PLACE_URL =
  'https://www.google.com/maps/place/INXORA/@-12.0497841,-77.0803658,17z/data=!3m1!4b1!4m6!3m5!1s0x9105c9f1ce2026b9:0x90c554afcdbdc128!8m2!3d-12.049784!4d-77.080366!16s%2Fg%2F11xvgt6wfx' as const;

/**
 * Iframe embebido (sin API key), misma posición.
 * @param hl código de idioma p. ej. es, en, pt
 */
export function inxoraGoogleMapsEmbedSrc(hl: string): string {
  return `https://www.google.com/maps?q=${INXORA_LAT},${INXORA_LNG}&z=15&output=embed&hl=${encodeURIComponent(hl)}`;
}
