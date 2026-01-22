import { axiosPrivate as api } from "src/config/axios";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface Team {
  id: string;
  name: string;
  members?: number;
  createdAt?: string;
}

export interface CreateTeamPayload {
  name: string;
}

export interface UpdateTeamPayload {
  name?: string;
}

/* -------------------------------------------------------------------------- */
/* Service                                                                    */
/* -------------------------------------------------------------------------- */

export const teamsService = {
  /* ---------------------------------------------------------------------- */
  /* Create Team (Head only)                                                 */
  /* POST /teams                                                             */
  /* ---------------------------------------------------------------------- */
  create(payload: CreateTeamPayload) {
    return api.post("/teams", payload);
  },

  /* ---------------------------------------------------------------------- */
  /* Get All Teams (Head only)                                               */
  /* GET /teams                                                              */
  /* ---------------------------------------------------------------------- */
  getAll() {
    return api.get<{ success: boolean; data: Team[] }>("/teams");
  },

  /* ---------------------------------------------------------------------- */
  /* Get My Team (Supervisor only)                                           */
  /* GET /teams/me                                                           */
  /* ---------------------------------------------------------------------- */
  getMyTeam(id: string) {
    return api.get(`/teams/${id}`);
  },

  /* ---------------------------------------------------------------------- */
  /* Update Team (Head only)                                                 */
  /* PATCH /teams/:teamId                                                    */
  /* ---------------------------------------------------------------------- */
  update(teamId: string, payload: UpdateTeamPayload) {
    return api.patch(`/teams/${teamId}`, payload);
  },

  /* ---------------------------------------------------------------------- */
  /* Delete Team (Head only)                                                 */
  /* DELETE /teams/:teamId                                                   */
  /* ---------------------------------------------------------------------- */
  remove(teamId: string) {
    return api.delete(`/teams/${teamId}`);
  },
};
