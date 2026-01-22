import routes from "@/config/paths";
import { User2Icon, AlignHorizontalJustifyCenter } from "lucide-react";

export const userSidebarMenu = [
  {
    title: "Dashboard",
    path: routes.dashboard,
    icon: AlignHorizontalJustifyCenter,
  },
  {
    title: "Teams",
    path: routes.teams,
    icon: User2Icon,
  },
];
