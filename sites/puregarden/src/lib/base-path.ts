/** Where this site lives on the shared domain. */
export const BASE_PATH = "/puregarden";

/**
 * URL of a file in public/. Next.js adds the base path to links by itself,
 * but not to image sources.
 */
export const asset = (path: `/${string}`) => `${BASE_PATH}${path}`;
