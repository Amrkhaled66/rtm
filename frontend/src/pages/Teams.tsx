import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import Table from "@/components/ui/Table";
import DashCard from "@/components/ui/DashCard";
import AddNewTeamModel from "@/components/DashBoard/taems/AddNewTeamModel";

import { useState } from "react";
import TeamsColumns, { type Team } from "@/config/data/TeamsColumns";
import { useTeams } from "@/hooks/queries/team.queries";

import { Users, UserCheck, TrendingUp, PlusCircle } from "lucide-react";
import ErrorState from "@/components/ui/ErrorState";
/* -------------------------------------------------------------------------- */
/* Teams List Page                                                            */
/* -------------------------------------------------------------------------- */
export default function TeamsListPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  /* ------------------------------------------------------------------------ */
  /* Queries                                                                  */
  /* ------------------------------------------------------------------------ */
  const { data: teams = [], isLoading, isError, error } = useTeams();

  /* ------------------------------------------------------------------------ */
  /* Derived Analytics                                                        */
  /* ------------------------------------------------------------------------ */
  const totalTeams = teams.length;

  const totalAgents = teams.reduce((sum, team) => sum + (team.members ?? 0), 0);

  const avgTeamSize =
    totalTeams > 0 ? Number((totalAgents / totalTeams).toFixed(1)) : 0;

  /* ------------------------------------------------------------------------ */
  /* Render                                                                   */
  /* ------------------------------------------------------------------------ */

  if (isError) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Teams"
          description="Manage all teams and their members"
        >
          <Button onClick={() => setIsCreateOpen(true)} className="flex">
            Create Team
            <PlusCircle className="ms-2" />
          </Button>
        </PageHeader>
        <ErrorState message={error?.message} />
      </div>
    );
  }
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Teams"
        description="Manage all teams and their members"
      >
        <Button onClick={() => setIsCreateOpen(true)} className="flex">
          Create Team
          <PlusCircle className="ms-2" />
        </Button>
      </PageHeader>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashCard
          title="Total Teams"
          value={totalTeams}
          icon={Users}
          gradient="bg-primary-400"
          delay={0}
          loading={isLoading}
        />

        <DashCard
          title="Total Agents"
          value={totalAgents}
          icon={UserCheck}
          gradient="bg-primary-400"
          delay={0.1}
          loading={isLoading}
        />

        <DashCard
          title="Average Team Size"
          value={avgTeamSize}
          icon={TrendingUp}
          gradient="bg-primary-400"
          delay={0.2}
          loading={isLoading}
        />
      </div>

      {/* Teams Table */}
      <Table<Team>
        columns={TeamsColumns}
        data={teams}
        loading={isLoading}
        pagination
        paginationServer={false}
        pageSize={10}
        totalRows={teams.length}
        onPageChange={(page) => console.log("page", page)}
        onPageSizeChange={(size) => console.log("size", size)}
        noDataText="No teams found"
      />

      <AddNewTeamModel
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
}
