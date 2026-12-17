const escapeRegExp = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Filters a list of services by search query.
 * Prefers exact phrase matches (e.g. "AC Repair" -> only "AC Repair")
 * before falling back to multi-word matching across title, tagline, and category.
 */
export function filterServicesByQuery(services, query) {
  const cleanQuery = (query || '').toLowerCase().trim().replace(/\s+/g, ' ');
  if (!cleanQuery) return services;

  const phraseRegex = new RegExp(`(?:^|\\b)${escapeRegExp(cleanQuery)}`);
  const phraseMatches = services.filter((srv) => {
    const titleAndTagline = `${srv.title} ${srv.tagline}`.toLowerCase();
    return phraseRegex.test(titleAndTagline);
  });

  if (phraseMatches.length > 0) {
    return phraseMatches;
  }

  const terms = cleanQuery.split(' ').filter(Boolean);
  return services.filter((srv) => {
    const haystack = `${srv.title} ${srv.tagline} ${srv.description || ''} ${srv.categoryLabel || ''}`.toLowerCase();
    return terms.every((term) => new RegExp(`(?:^|\\b)${escapeRegExp(term)}`).test(haystack));
  });
}
