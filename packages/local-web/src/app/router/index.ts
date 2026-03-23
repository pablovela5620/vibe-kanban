import { createRouter } from '@tanstack/react-router';
import { routeTree } from '@web/routeTree.gen';

const routerBasepath =
  import.meta.env.BASE_URL === '/'
    ? '/'
    : import.meta.env.BASE_URL.replace(/\/$/, '');

export const router = createRouter({
  routeTree,
  basepath: routerBasepath,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
