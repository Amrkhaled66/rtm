import { createUser, getUsersByTeam } from "#src/services/user.service.js";
import { USER_ROLES } from "#src/constants/roles.js";
export async function create(req, res) {
  try {
    const {
      firstName,
      lastName,
      email,
      password,
      role,
      teamId,
      organizationId,
    } = req.body;

    if (req.user.role === USER_ROLES.SUPERVISOR && teamId !== req.user.teamId) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    if (
      req.user.role === USER_ROLES.HEAD &&
      organizationId !== req.user.organizationId
    ) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    if (role === USER_ROLES.HEAD) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }

    const user = await createUser({
      firstName,
      lastName,
      email,
      password,
      role,
      teamId,
      organizationId,
    });

    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res
      .status(err.statusCode || "500")
      .json({ success: false, message: err.message });
  }
}

export async function listByTeam(req, res) {
  const teamId =
    req.user.role === USER_ROLES.HEAD ? req.query.teamId : req.user.teamId;

  const users = await getUsersByTeam({ teamId });

  res.json({ success: true, data: users });
}
