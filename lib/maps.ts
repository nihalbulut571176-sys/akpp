import type { Coordinates, PublicService } from "@/types/service";

const EARTH_RADIUS_KM = 6371;

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}

export function haversineDistance(origin: Coordinates, target: Coordinates) {
  const dLat = toRadians(target.lat - origin.lat);
  const dLng = toRadians(target.lng - origin.lng);
  const lat1 = toRadians(origin.lat);
  const lat2 = toRadians(target.lat);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

export function getNearestService(
  services: PublicService[],
  userCoords: Coordinates
): { service: PublicService; distance: number } | null {
  const ranked = services
    .filter((service) => service.coords.length > 0)
    .map((service) => {
      const distance = Math.min(
        ...service.coords.map((coords) => haversineDistance(userCoords, coords))
      );

      return { service, distance };
    })
    .sort((a, b) => a.distance - b.distance);

  return ranked[0] ?? null;
}

export function getDistanceMap(services: PublicService[], userCoords: Coordinates) {
  return new Map(
    services
      .filter((service) => service.coords.length > 0)
      .map((service) => [
        service.id,
        Math.min(...service.coords.map((coords) => haversineDistance(userCoords, coords)))
      ])
  );
}

export function formatDistance(distance: number) {
  if (distance < 1) {
    return `${Math.round(distance * 1000)} м`;
  }

  return `${distance.toFixed(1)} км`;
}
