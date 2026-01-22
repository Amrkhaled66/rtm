import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";

const Team = sequelize.define(
  "Team",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
      unique: true,
    },

    organizationId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    headId: {
      type: DataTypes.UUID,
      defaultValue:1,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
  },
);

/* associations */
Team.associate = (models) => {
  Team.hasMany(models.User, {
    foreignKey: "teamId",
    as: "users",
  });

  Team.belongsTo(models.Organization, {
    foreignKey: "organizationId",
    as: "organization",
  });
Team.belongsTo(models.User, {
  foreignKey: "headId", 
  as: "head",  // This refers to the head of the team
  onDelete: "NO ACTION",
  onUpdate: "CASCADE",
});
};

export default Team;
