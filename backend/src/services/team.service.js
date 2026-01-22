import { Team, User } from "#src/models/index.js";
import sequelize from "#src/config/db.js";
import { USER_ROLES } from "#src/constants/roles.js";
/**
 * Create a new team (HEAD only)
 */
export async function createTeam({ name, organizationId, headId }) {
  const team = await Team.create({ name, organizationId, headId });

  return team;
}

/**
 * Get all teams (HEAD only)
 */

export async function getTeamsForUser(organizationId) {
  if (!organizationId) return [];

  return Team.findAll({
    where: { organizationId },
    include: [
      {
        model: User,
        as: "users", // يجب أن تكون العلاقة تعرف بـ 'users'
        attributes: [], // نحتاج بس عدد الأعضاء
      },
    ],
    attributes: {
      include: [
        [sequelize.fn("COUNT", sequelize.col("users.id")), "members"], // نحسب عدد الأعضاء
      ],
    },
    group: ["Team.id"], // تجمع النتائج حسب الـ Team
    order: [["createdAt", "DESC"]],
  });
}

/**
 * Get my team (SUPERVISOR)
 */

export async function getMyTeam({ user, id }) {
  const where = { id };

  // Supervisor → only his team
  if (user.role === USER_ROLES.SUPERVISOR) {
    where.id = user.teamId;
  }

  // Head → any team in his organization
  if (user.role === USER_ROLES.HEAD) {
    where.organizationId = user.organizationId;
  }

  const team = await Team.findOne({
    where,
    attributes: ["id", "name", "organizationId", "createdAt"],
    include: [
      {
        model: User,
        as: "users",
        attributes: ["id", "firstName", "lastName", "email", "role"],
      },
    ],
  });

  if (!team) return null;

  const supervisorsCount = team.users.filter(
    (u) => u.role === USER_ROLES.SUPERVISOR,
  ).length;

  const agentsCount = team.users.filter((u) => u.role === USER_ROLES.AGENT).length;

  return {
    id: team.id,
    name: team.name,
    organizationId: team.organizationId,
    createdAt: team.createdAt,

    stats: {
      totalMembers: team.users.length,
      supervisorsCount,
      agentsCount,
    },

    members: team.users,
  };
}

/**
 * Get team users
 * - Head: any team
 * - Supervisor: only his team
 */
export async function getTeamUsers({ teamId }) {
  return User.findAll({
    where: { teamId, isActive: true },
    attributes: ["id", "firstName", "lastName", "email", "role"],
  });
}

/**
 * Update team name (HEAD only)
 */
export async function updateTeam({ teamId, name }) {
  const team = await Team.findByPk(teamId);
  if (!team) throw new Error("Team not found");

  team.name = name;
  await team.save();

  return team;
}

export async function deleteTeam({ teamId }) {
  const team = await Team.findByPk(teamId, {
    include: [
      {
        model: User,
        as: "users",
        attributes: [],
      },
    ],
    attributes: {
      include: [
        [sequelize.fn("COUNT", sequelize.col("users.id")), "membersCount"],
      ],
    },
    group: ["Team.id"],
  });

  if (!team) {
    throw new Error("Team not found");
  }

  const membersCount = Number(team.get("membersCount"));

  if (membersCount > 0) {
    throw new Error(
      "Cannot delete team. Please remove all members before deleting the team.",
    );
  }

  await team.destroy();

  return true;
}
