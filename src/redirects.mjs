// Addresses from the earlier version of the site, so old links still land.
import { companies, projects } from "./model.mjs";

export const redirects = () => [
  ["tracker.html", ""], ["fission", "method/#data"], ["deployments", "projects/"], ["companies", "projects/#companies"],
  ["map", "projects/"], ["financing", "deals/"], ["capital", "deals/"], ["bd", "deals/"],
  ["federal-action", "dates/#washington"], ["updates", "#latest"], ["methodology", "method/"],
  ...projects.map((item) => [`deployments/${item.slug}`, `projects/${item.slug}/`]),
  ["deployments/radiant-kaleidos-ripper-pilot", "projects/kaleidos-dome/"],
  // Companies kept their addresses, so only the list page needs one.
].filter(([from]) => !companies.some((item) => from === `companies/${item.slug}`));
