import type { TableColumn } from "react-data-table-component";
import { Link as LinkIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui";
import paths from "../paths";
// import { Badge } from "@/components/ui/Badge";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */
export type TeamMember = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
};

/* -------------------------------------------------------------------------- */
/* Columns                                                                    */
/* -------------------------------------------------------------------------- */
const MembersColumns: TableColumn<TeamMember>[] = [
  {
    name: "Name",
    selector: (row: any) => `${row.firstName} ${row.lastName}`,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row: any) => row.email,
    sortable: true,
  },
  {
    name: "Role",
    cell: (row: any) => (
      <p>{row.role}</p>
      //   <Badge variant="secondary" className="capitalize">
      //   </Badge>
    ),
    sortable: true,
  },
  {
    name: "Profile",
    cell: (row: { id: string }) => (
      <Link to={paths.profile + paths.users + "/" + row.id}>
        <Button>
          <LinkIcon size={18} />
        </Button>
      </Link>
    ),
  },
];

export default MembersColumns;
