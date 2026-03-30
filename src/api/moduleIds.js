export const ID_TO_SLUG = Object.freeze({
  1: "arado",
  2: "disquera",
  3: "siembra",
  4: "riego",
  5: "fitosanitario",
});

const idToSlugEntries = Object.entries(ID_TO_SLUG);
const slugToIdEntries = idToSlugEntries.map(([idText, slug]) => [slug, Number(idText)]);

export const SLUG_TO_ID = Object.freeze(Object.fromEntries(slugToIdEntries));

export const ID_TO_DBNAME = Object.freeze({
  1: "Arado",
  2: "Disquera",
  3: "Siembra",
  4: "Riego",
  5: "Fitosanitario",
});

const slugToDbNameEntries = idToSlugEntries.map(([idText, slug]) => [slug, ID_TO_DBNAME[Number(idText)]]);
export const SLUG_TO_DBNAME = Object.freeze(Object.fromEntries(slugToDbNameEntries));

export function getSlugById(id) {
  return ID_TO_SLUG[id] ?? null;
}

export function getModuleBySlug(slug) {
  if (!slug) return 0;
  return SLUG_TO_ID[String(slug).toLowerCase()] ?? 0;
}

export function getDbNameBySlug(slug) {
  if (!slug) return "";
  return SLUG_TO_DBNAME[String(slug).toLowerCase()] ?? "";
}
