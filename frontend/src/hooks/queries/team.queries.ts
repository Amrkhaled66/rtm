import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teamsService } from "@/services/team.service";

export const useTeams = () =>
  useQuery({
    queryKey: ["teams"],
    queryFn: () => teamsService.getAll().then(res => res.data.data),
  });
/* GET MY TEAM (SUPERVISOR) */
export const useMyTeam = (id:string) =>
  useQuery({
    queryKey: ["my-team"],
    queryFn: () => teamsService.getMyTeam(id).then(res => res.data.data),
  });
/* CREATE TEAM */
export const useCreateTeam = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: teamsService.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teams"] });
    },
  });
};
/* UPDATE TEAM */
export const useUpdateTeam = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ teamId, name }: { teamId: string; name: string }) =>
      teamsService.update(teamId, { name }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teams"] });
    },
  });
};
/* DELETE TEAM */
export const useDeleteTeam = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: teamsService.remove,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teams"] });
    },
  });
};
