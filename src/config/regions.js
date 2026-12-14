// Routiva service regions.
//
// The whole app (location search, map picker, bounds checks, map defaults) reads from this list.
// To launch a new city, set `enabled: true` on it (and mirror the same change in
// supabase/functions/_shared/regions.ts so the server accepts it too). Nothing else needs editing.
//
// Bounds are generous rectangles around each metro area (lat / lng in degrees).

export const SERVICE_REGIONS = [
  {
    id: 'ahmedabad',
    name: 'Ahmedabad',
    state: 'Gujarat',
    enabled: true,
    center: { lat: 23.0225, lng: 72.5714 },
    bounds: { minLat: 22.88, maxLat: 23.2, minLng: 72.4, maxLng: 72.78 }
  },
  {
    id: 'gandhinagar',
    name: 'Gandhinagar',
    state: 'Gujarat',
    enabled: true,
    center: { lat: 23.2156, lng: 72.6369 },
    bounds: { minLat: 23.1, maxLat: 23.32, minLng: 72.4, maxLng: 72.78 }
  },
  // ---- Planned Gujarat expansion (flip `enabled` when ready to launch) ----
  {
    id: 'vadodara',
    name: 'Vadodara',
    state: 'Gujarat',
    enabled: false,
    center: { lat: 22.3072, lng: 73.1812 },
    bounds: { minLat: 22.2, maxLat: 22.42, minLng: 73.05, maxLng: 73.3 }
  },
  {
    id: 'surat',
    name: 'Surat',
    state: 'Gujarat',
    enabled: false,
    center: { lat: 21.1702, lng: 72.8311 },
    bounds: { minLat: 21.05, maxLat: 21.3, minLng: 72.68, maxLng: 72.98 }
  },
  {
    id: 'rajkot',
    name: 'Rajkot',
    state: 'Gujarat',
    enabled: false,
    center: { lat: 22.3039, lng: 70.8022 },
    bounds: { minLat: 22.2, maxLat: 22.4, minLng: 70.7, maxLng: 70.9 }
  }
];

export const ACTIVE_REGIONS = SERVICE_REGIONS.filter((r) => r.enabled);

/** Human label for the live service area, e.g. "Ahmedabad / Gandhinagar". */
export const SERVICE_AREA_LABEL = ACTIVE_REGIONS.map((r) => r.name).join(' / ');

/** One rectangle covering every active region (used for map limits and search biasing). */
export const SERVICE_AREA_BOUNDS = ACTIVE_REGIONS.reduce(
  (acc, r) => ({
    minLat: Math.min(acc.minLat, r.bounds.minLat),
    maxLat: Math.max(acc.maxLat, r.bounds.maxLat),
    minLng: Math.min(acc.minLng, r.bounds.minLng),
    maxLng: Math.max(acc.maxLng, r.bounds.maxLng)
  }),
  { minLat: 90, maxLat: -90, minLng: 180, maxLng: -180 }
);

/** Default map center: the first active region. */
export const DEFAULT_MAP_CENTER = ACTIVE_REGIONS[0]?.center || { lat: 23.0225, lng: 72.5714 };

/** Returns the active region containing the point, or null. */
export function findRegionForPoint(lat, lng) {
  const la = Number(lat);
  const ln = Number(lng);
  if (!Number.isFinite(la) || !Number.isFinite(ln)) return null;
  return (
    ACTIVE_REGIONS.find(
      (r) => la >= r.bounds.minLat && la <= r.bounds.maxLat && ln >= r.bounds.minLng && ln <= r.bounds.maxLng
    ) || null
  );
}

/** True when the point lies inside any active service region. */
export function isInsideServiceArea(lat, lng) {
  return findRegionForPoint(lat, lng) !== null;
}
