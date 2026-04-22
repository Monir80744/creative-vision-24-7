import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ArticlePage } from "./pages/ArticlePage";
import { CategoryPage } from "./pages/CategoryPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { LiveTvPage } from "./pages/LiveTvPage";
import { VideoGalleryPage } from "./pages/VideoGalleryPage";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster position="top-right" />
    </>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const liveTvRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/live-tv",
  component: LiveTvPage,
});

const videoGalleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/video-gallery",
  component: VideoGalleryPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/article/$id",
  component: () => {
    const { id } = articleRoute.useParams();
    return <ArticlePage articleId={id} />;
  },
});

// Category routes
const nationalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/national",
  component: () => <CategoryPage categorySlug="national" />,
});

const internationalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/international",
  component: () => <CategoryPage categorySlug="international" />,
});

const crimeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/crime",
  component: () => <CategoryPage categorySlug="crime" />,
});

const politicsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/politics",
  component: () => <CategoryPage categorySlug="politics" />,
});

const entertainmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/entertainment",
  component: () => <CategoryPage categorySlug="entertainment" />,
});

const talkShowRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/talk-show",
  component: () => <CategoryPage categorySlug="talk-show" />,
});

const sportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sports",
  component: () => <CategoryPage categorySlug="sports" />,
});

const economyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/economy",
  component: () => <CategoryPage categorySlug="economy" />,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  liveTvRoute,
  videoGalleryRoute,
  contactRoute,
  articleRoute,
  nationalRoute,
  internationalRoute,
  crimeRoute,
  politicsRoute,
  entertainmentRoute,
  talkShowRoute,
  sportsRoute,
  economyRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
