/** Which body a 3D hero shows: atlana's planet, a moons moon, or a Constellations star cluster. */
export type SceneVariant = "planet" | "moon" | "stars";

export const STILLS: Record<SceneVariant, string> = {
  planet: "/brand/planet.svg",
  moon: "/brand/moons.svg",
  stars: "/brand/constellations.svg",
};
