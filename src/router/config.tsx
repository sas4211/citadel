import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Admin from "../pages/admin/page";
import GolfTournamentPage from "../pages/GolfTournamentPage";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/admin",
    element: <Admin />,
  },
  {
    path: "/citadel-charity-golf-tournament-2026",
    element: <GolfTournamentPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
