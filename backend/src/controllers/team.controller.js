import {
  createTeam,
  getMyTeam,
  updateTeam,
  deleteTeam,
  getTeamsForUser,
} from "#src/services/team.service.js";

/**
 * POST /teams
 * Head only
 */
export async function create(req, res) {
  const { name } = req.body;
  const organizationId = req.user.organizationId;
  const headId = req.user.id;

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Team name is required",
    });
  }

  const team = await createTeam({ name, organizationId, headId });

  res.status(201).json({
    success: true,
    data: team,
  });
}

/**
 * GET /teams
 * Head only
 */
export async function list(req, res) {
  // const userId = req.user.id;
  const organizationId = req.user.organizationId;
  const teams = await getTeamsForUser(organizationId);

  res.json({
    success: true,
    data: teams,
  });
}

/**
 * GET /teams/me
 * Supervisor
 */
export async function myTeam(req, res) {
  const { user } = req;
  const { id } = req.params;
  console.log(id)
  if (!id) {
    return res.status(400).json({
      success: false,
      message: "Team ID is required",
    });
  }

  const team = await getMyTeam({ user, id });

  if (!team) {
    return res.status(403).json({
      success: false,
      message: "You do not have access to this team",
    });
  }

  return res.json({
    success: true,
    data: team,
  });
}


/**
 * PATCH /teams/:teamId
 * Head only
 */
export async function update(req, res) {
  const { teamId } = req.params;
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Team name is required",
    });
  }

  const team = await updateTeam({ teamId, name });

  res.json({
    success: true,
    data: team,
  });
}

/**
 * DELETE /teams/:teamId
 * Head only
 */
export async function remove(req, res) {
  const { teamId } = req.params;

  await deleteTeam({ teamId });

  res.json({
    success: true,
    message: "Team deleted successfully",
  });
}
