import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";

const ShiftAssignment = sequelize.define(
  "ShiftAssignment",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    agentId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    shiftName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    shiftStartTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    shiftEndTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    effectiveFrom: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    effectiveTo: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
  }
);

/* associations */
ShiftAssignment.associate = (models) => {
  ShiftAssignment.belongsTo(models.User, {
    foreignKey: "agentId",
    as: "agent",
  });
};

export default ShiftAssignment;
