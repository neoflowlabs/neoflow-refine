/**
 * Client logos shown in the "Trusted by" strip on the homepage.
 *
 * Only add a client here once they've agreed to be named. The strip stays hidden while
 * this list is empty, so nothing half-finished ever shows on the site.
 *
 * To add one: put the logo file in /public/clients/ (SVG or PNG, ideally white or
 * light-coloured on a transparent background), then add an entry below, e.g.
 *   { name: "International Talent Association", logo: "/clients/ita.svg" },
 */
export type ClientLogo = { name: string; logo: string; url?: string };

export const CLIENT_LOGOS: ClientLogo[] = [];
