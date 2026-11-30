export type Coordenadas = { latitude: number; longitude: number };

/** Distância em linha reta (fórmula de Haversine), em km. */
export function distanciaKm(a: Coordenadas, b: Coordenadas) {
  const rad = Math.PI / 180;
  const dLat = (b.latitude - a.latitude) * rad;
  const dLon = (b.longitude - a.longitude) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export const formatarDistancia = (km: number) => (km < 1 ? "a menos de 1 km" : `a ${Math.round(km).toLocaleString("pt-BR")} km`);
