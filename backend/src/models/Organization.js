import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";

const Organization = sequelize.define(
  "Organization",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
  },
);

/* associations */
Organization.associate = (models) => {
  Organization.hasMany(models.User, {
    foreignKey: "organizationId",
    as: "users",
  });

  Organization.hasMany(models.Team, {
    foreignKey: "organizationId",
    as: "teams",
  });
};

export default Organization;
