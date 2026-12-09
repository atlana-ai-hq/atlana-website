// Links and versions used across the pages. Keep versions in step with the
// latest releases: every command on the site must exist in them.
export const ATLANA_VERSION = "v0.1.19";
export const BASALTO_VERSION = "v0.1.0";

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const gh = "https://github.com/atlana-ai-hq";
export const links = {
  org: gh,
  atlana: `${gh}/atlana-station`,
  atlanaReleases: `${gh}/atlana-station/releases`,
  atlanaSpec: `${gh}/atlana-station/blob/main/spec/README.md`,
  atlanaAuthoring: `${gh}/atlana-station/blob/main/docs/authoring.md`,
  atlanaAuthoringPt: `${gh}/atlana-station/blob/main/docs/authoring.pt-BR.md`,
  atlanaMigration: `${gh}/atlana-station/blob/main/docs/migration.md`,
  atlanaMigrationPt: `${gh}/atlana-station/blob/main/docs/migration.pt-BR.md`,
  atlanaContributing: `${gh}/atlana-station/blob/main/CONTRIBUTING.md`,
  atlanaAgents: `${gh}/atlana-station#supported-agents`,
  moons: `${gh}/atlana-moons`,
  moonsGettingStarted: `${gh}/atlana-moons/blob/main/docs/getting-started.md`,
  moonsGettingStartedPt: `${gh}/atlana-moons/blob/main/docs/getting-started.pt-BR.md`,
  moonsManualTest: `${gh}/atlana-moons/blob/main/docs/manual-test.md`,
  basalto: `${gh}/atlana-basalto`,
  basaltoReleases: `${gh}/atlana-basalto/releases`,
  basaltoAdrs: `${gh}/atlana-basalto/tree/main/docs/adr`,
  basaltoEval: `${gh}/atlana-basalto/tree/main/eval`,
  constellations: `${gh}/constellations`,
  template: `${gh}/constellations-template`,
  website: `${gh}/atlana-website`,
  agentSkills: "https://agentskills.io",
};
