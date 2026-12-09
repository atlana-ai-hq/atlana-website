/** Which body a 3D hero shows: Station's orbital station, a moons moon, a Constellations star cluster, or Basalto's basalt columns. */
export type SceneVariant = "station" | "moon" | "stars" | "basalt";

export const STILLS: Record<SceneVariant, string> = {
  station: "/brand/station.svg",
  moon: "/brand/moons.svg",
  stars: "/brand/constellations.svg",
  basalt: "/brand/basalto.svg",
};
