import { createHashHistory, createRootRoute, createRoute, createRouter, Link, Outlet } from "@tanstack/react-router";
import { HomeScreen } from "./home";
import { DashboardScreen } from "./dashboard";
import { StudioScreen } from "./studio";
import { ChatScreen } from "./chat";
import { GamesScreen } from "./games";

const rootRoute = createRootRoute({
  component: () => (
    <div style={{ minHeight: "100vh", background: "#f7f8ff", color: "#2d2a44" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1.25rem 2rem",
          position: "sticky",
          top: 0,
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(125, 92, 245, 0.1)",
          zIndex: 10
        }}
      >
        <strong>Crush Connect</strong>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/">Accueil</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/chat">Chat</Link>
          <Link to="/games">Jeux</Link>
          <Link to="/studio">Design Studio</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
});

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomeScreen });
const dashboardRoute = createRoute({ getParentRoute: () => rootRoute, path: "dashboard", component: DashboardScreen });
const chatRoute = createRoute({ getParentRoute: () => rootRoute, path: "chat", component: ChatScreen });
const gamesRoute = createRoute({ getParentRoute: () => rootRoute, path: "games", component: GamesScreen });
const studioRoute = createRoute({ getParentRoute: () => rootRoute, path: "studio", component: StudioScreen });

const routeTree = rootRoute.addChildren([homeRoute, dashboardRoute, chatRoute, gamesRoute, studioRoute]);

export const router = createRouter({ routeTree, history: createHashHistory() });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
