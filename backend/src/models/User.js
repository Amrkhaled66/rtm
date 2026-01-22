import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";
import { USER_ROLES } from "#src/constants/roles.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
    },

    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    role: {
      type: DataTypes.ENUM(...Object.values(USER_ROLES)),
      allowNull: false,
      defaultValue: USER_ROLES.AGENT,
    },

    /* Team membership (operational) */
    teamId: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    /* Scope (VERY IMPORTANT) */
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
  }
);


/* associations */
User.associate = (models) => {
  User.belongsTo(models.Team, {
    foreignKey: "teamId",
    as: "team",
  });

  User.hasMany(models.ShiftAssignment, {
    foreignKey: "agentId",
    as: "shiftAssignments",
  });

  User.hasMany(models.AttendanceLog, {
    foreignKey: "agentId",
    as: "attendanceLogs",
  });

  User.hasMany(models.Request, {
    foreignKey: "agentId",
    as: "requests",
  });

  User.hasMany(models.Action, {
    foreignKey: "actorId",
    as: "actions",
  });
};

export default User;
