import { User, Team } from "#src/models/index.js";
import { ApiError } from "#src/utils/ApiError.js";
import bcrypt from "bcryptjs";
/**
 * Create user (agent / supervisor)
 * Only head can do this
 */
export async function createUser({
  firstName,
  lastName,
  email,
  password,
  role,
  teamId,
  organizationId,
}) {
  const isExists = await User.findOne({ where: { email } });
  if (isExists) {
    throw new ApiError("Email already in use", 409);
  }

  const team = await Team.findByPk(teamId);
  if (!team) throw new ApiError("Team not found", 404);

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    firstName,
    lastName,
    email,
    password: hashedPassword,
    role,
    teamId,
    organizationId,
  });
  return user;
}

/**
 * Get users by team (scoped)
 */
export async function getUsersByTeam({ teamId }) {
  return User.findAll({
    where: { teamId, isActive: true },
    attributes: { exclude: ["password"] },
  });
}
