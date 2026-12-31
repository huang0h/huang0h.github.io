export const prerender = true;

import type { LayoutLoad } from './$types';

function populateRouteParams(params: Record<string, string>, routeParts: string[]) {
  return routeParts.filter(part => Boolean(part)).map((part) => {
    if (part.at(0) === '[' && part.at(-1) === ']') {
      const paramName = part.slice(1, -1);
      // TODO figure out how to handle missing values?
      return params[paramName] ?? null;
    } else {
      return part;
    }
  });
}

export const load: LayoutLoad = ({ params, route }) => {
  let routeData;
  if (route.id === '/') {
    routeData = { title: 'Hello, friend.', parentPage: 'home' };
  } else if (route.id === null) {
    routeData = { title: 'error', parentPage: null };
  } else {
    const routeParts = populateRouteParams(params, route.id.split('/'));
    console.info(routeParts);

    // TODO: capitalization flag in md frontmatter
    routeData = {
      /// @ts-expect-error
      title: `${routeParts.at(-1)?.charAt(0).toUpperCase()}${routeParts.at(-1).slice(1)}`,
      parentPage: routeParts[0],
      breadcrumbs: routeParts.slice(0, -1),
    };
  }

  return {
    breadcrumbs: [],
    ...routeData,
  };
};
