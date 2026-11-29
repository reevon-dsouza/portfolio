import type { Route } from '../data/resume';

// Compiled regexes, cached per routes array so every call after the first only matches.
const compiled = new WeakMap<Route[], RegExp[]>();

/** First route whose pattern matches the query (case-insensitive), plus the matched text. */
export function findRoute(query: string, routes: Route[]): { route: Route; word: string } | null {
  if (!query.trim()) return null;
  let regexes = compiled.get(routes);
  if (!regexes) compiled.set(routes, (regexes = routes.map((r) => new RegExp(r.pattern, 'i'))));
  for (const [i, regex] of regexes.entries()) {
    const match = query.match(regex);
    if (match) return { route: routes[i], word: match[0] };
  }
  return null;
}
