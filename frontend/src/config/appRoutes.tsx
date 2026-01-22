import { Navigate } from "react-router-dom";
import { Signin, Signup, DashBoard, Teams, TeamList } from "@/pages";
import DashBoardLayout from "@/layouts/DahsBoardLayout";
import paths from "./paths";
import { OnlyGuest, AuthGuard } from "@/middlewares";

const routes = {
  root: {
    path: "/",
    element: <Navigate to={paths.signin} />,
  },

  signin: {
    path: paths.signin,
    element: (
      <OnlyGuest>
        <Signin />
      </OnlyGuest>
    ),
  },

  signup: {
    path: paths.signup,
    element: (
      <OnlyGuest>
        <Signup />
      </OnlyGuest>
    ),
  },

  profileLayout: {
    path: paths.profile,
    element: (
      <AuthGuard>
        <DashBoardLayout />
      </AuthGuard>
    ),

    children: {
      index: {
        element: <Navigate to={paths.dashboard} />,
      },
      dashboard: {
        path: paths.dashboard.replace("/", ""),
        element: <DashBoard />,
      },
      teams: {
        path: paths.teams.replace("/", ""),
        element: <Teams />,
      },
      team: {
        path: paths.team.replace("/", ""),
        element: <TeamList />,
      },
    },
  },
};

export default routes;
