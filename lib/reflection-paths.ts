export const bases = { zh: "/reflections", vi: "/vi/tan-van" };
export const slugs = ["hearing", "dirty-work"];
export const reflectionPairs = Object.fromEntries(
  ["", ...slugs.map(slug => "/" + slug)].map(suffix => [bases.zh + suffix, bases.vi + suffix])
);
