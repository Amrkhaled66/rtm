import TeamItem from "./TeamItem";

const dummyTeams = [
  { id: "1", name: "Support Team A", members: 12 },
  { id: "2", name: "Sales Team B", members: 8 },
  { id: "3", name: "Operations Team C", members: 15 },
];

export default function TeamsTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full border-collapse">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Team
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
              Members
            </th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {dummyTeams.map((team) => (
            <TeamItem key={team.id} team={team} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
