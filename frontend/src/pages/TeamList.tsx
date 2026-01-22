import { useState } from "react";
import { useMyTeam } from "@/hooks/queries/team.queries";
import { useParams } from "react-router-dom";
import DashCard from "@/components/ui/DashCard";
import { Users, User, PlusCircle } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { Button } from "@/components/ui";

import AddNewUserToTeamModel from "@/components/DashBoard/taems/AddNewUserToTeamModel";
import Table from "@/components/ui/Table";
import MembersColumns, { type TeamMember } from "@/config/data/TeamListColumns";
import ErrorState from "@/components/ui/ErrorState";
const TeamList = () => {
  const { teamId } = useParams();
  const { data, isLoading, refetch, isError, error } = useMyTeam(teamId || "");

  const stats = data?.stats;
  const members = data?.members ?? [];

  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  if (isError) {
    return <ErrorState message={error?.message} onRetry={refetch} />
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={data?.name ?? ""}
        description="Manage all team members"
      >
        <Button
          onClick={() => setIsAddUserOpen(true)}
          className="flex items-center gap-2"
        >
          Add New Member
          <PlusCircle />
        </Button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <DashCard
          title="Total Members"
          value={stats?.totalMembers ?? 0}
          icon={Users}
          loading={isLoading}
          gradient="bg-primary-400"
        />

        <DashCard
          title="Agents"
          value={stats?.agentsCount ?? 0}
          icon={User}
          loading={isLoading}
          gradient="bg-primary-400"
        />
      </div>

      {/* Members Table */}
      <Table<TeamMember>
        columns={MembersColumns}
        data={members}
        loading={isLoading}
        pagination
        pageSize={10}
        totalRows={members.length}
        noDataText="No members found"
      />

      {/* Add User Modal */}
      {teamId && (
        <AddNewUserToTeamModel
          isOpen={isAddUserOpen}
          teamId={teamId}
          onClose={() => {
            setIsAddUserOpen(false);
            refetch();
          }}
        />
      )}
    </div>
  );
};

export default TeamList;
