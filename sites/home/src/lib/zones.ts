/**
 * The other sites on this domain. Requests under `path` are passed on to the
 * site's own server: the address in `env`, or `dev` when it is not set.
 */
export const ZONES = [
  { path: "/britz", env: "BRITZ_URL", dev: "http://localhost:3000" },
  { path: "/puregarden", env: "PUREGARDEN_URL", dev: "http://localhost:3001" },
  { path: "/greektok", env: "GREEKTOK_URL", dev: "http://localhost:3002" },
] as const;

export function zoneRewrites(env: Record<string, string | undefined>) {
  return ZONES.flatMap((zone) => {
    const origin = env[zone.env] || zone.dev;
    return [
      { source: zone.path, destination: `${origin}${zone.path}` },
      {
        source: `${zone.path}/:path+`,
        destination: `${origin}${zone.path}/:path+`,
      },
    ];
  });
}
