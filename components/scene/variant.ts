/** Which body a 3D hero shows: Station's orbital station, a moons moon, or a Constellations star cluster. */
export type SceneVariant = "station" | "moon" | "stars";

export const STILLS: Record<SceneVariant, string> = {
  station: "/brand/station.svg",
  moon: "/brand/moons.svg",
  stars: "/brand/constellations.svg",
};
