import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import CharacterList from "./pages/CharacterList";
import CharacterDetail from "./pages/CharacterDetails";
import App from "./App";
import { z } from "zod";

const rootRoute = createRootRoute({
  component: App,
});

const indexRoute = createRoute({
  path: "/",
  getParentRoute: () => rootRoute,
  component: CharacterList,
  validateSearch: z.object({
    page: z.string().optional(),
  }),
});

const detailRoute = createRoute({
  path: "/character/$id",
  getParentRoute: () => rootRoute,
  component: CharacterDetail,
});

const routeTree = rootRoute.addChildren([indexRoute, detailRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
