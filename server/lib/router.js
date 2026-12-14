// Turns "/api/anime/:id" into a regex and finds the route matching a request
export function createRouter(routes) {
  const compiled = routes.map(({ method = "GET", path, handler }) => ({
    method,
    regex: new RegExp(`^${path.replace(/:(\w+)/g, "(?<$1>[^/]+)")}$`),
    handler,
  }));

  return function match(method, pathname) {
    for (const route of compiled) {
      if (route.method !== method) continue;
      const result = route.regex.exec(pathname);
      if (result) return { handler: route.handler, params: result.groups ?? {} };
    }
    return null;
  };
}
