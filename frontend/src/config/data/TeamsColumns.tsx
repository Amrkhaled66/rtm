import type { TableColumn } from "react-data-table-component";
import { Users, Eye } from "lucide-react";
import { Button } from "@/components/ui";
import { Link } from "react-router-dom";
import paths from "../paths";
export interface Team {
  id: string;
  name: string;
  members: number;
}

const columns: TableColumn<Team>[] = [
  {
    name: "Team",
    selector: (row) => row.name,
    cell: (row) => (
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-primary-400" />
        <span className="font-medium">{row.name}</span>
      </div>
    ),
  },
  {
    name: "Members",
    selector: (row) => row.members,
    cell: (row) => (
      <div className="flex items-center gap-2 text-gray-500">
        <Users size={16} />
        {row.members}
      </div>
    ),
  },
  {
    name: "Your Team",
    cell: (row) => (
      <div className="flex items-center gap-2">
        <Link to={`${paths.profile}${paths.teams}/${row.id}`}>
          <Button className="flex ">
            <Eye size={16} />
          </Button>
        </Link>
      </div>
    ),
  },
];

export default columns;
