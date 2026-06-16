import {
  DELAWARE_MUNICIPALITIES_LIST,
  getMunicipalityBySlug,
  type Municipality,
} from "@/data/allDelawareMunicipalities";

function haversineMiles(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function getNearbyMunicipalities(
  slug: string,
  count = 4
): Municipality[] {
  const current = getMunicipalityBySlug(slug);
  if (!current) return [];

  const seen = new Set<string>([slug]);
  const unique: Municipality[] = [];
  for (const m of DELAWARE_MUNICIPALITIES_LIST) {
    if (seen.has(m.slug)) continue;
    seen.add(m.slug);
    unique.push(m);
  }

  return unique
    .map((m) => ({ m, d: haversineMiles(current.coordinates, m.coordinates) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map((x) => x.m);
}
