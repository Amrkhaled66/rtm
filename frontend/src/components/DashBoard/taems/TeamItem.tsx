import { Pencil, Trash2, Users } from "lucide-react";

interface TeamTableRowProps {
  team: {
    id: string;
    name: string;
    members: number;
  };
}

export default function TeamTableRow({ team }: TeamTableRowProps) {
  return (
    <tr className="group border-t border-gray-100 transition-colors hover:bg-gray-50">
      {/* TEAM NAME */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-primary" />
          <span className="font-medium text-gray-800">
            {team.name}
          </span>
        </div>
      </td>

      {/* MEMBERS */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-2 text-gray-500">
          <Users size={16} />
          <span>{team.members}</span>
        </div>
      </td>

      {/* ACTIONS */}
      <td className="px-6 py-4 text-right">
        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="rounded-lg p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition"
            title="Edit team"
          >
            <Pencil size={18} />
          </button>

          <button
            className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 transition"
            title="Delete team"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
}