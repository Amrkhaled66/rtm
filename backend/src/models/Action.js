import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";

const Action = sequelize.define(
  "Action",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    actorId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    actionType: {
      type: DataTypes.STRING(120),
      allowNull: false,
      // examples:
      // ATTENDANCE_MARKED
      // REQUEST_APPROVED
      // REQUEST_REJECTED
      // SHIFT_UPLOADED
    },

    entityType: {
      type: DataTypes.STRING(60),
      allowNull: false,
      // attendance | request | shift | user
    },

    entityId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    oldValue: {
      type: DataTypes.JSON,
      allowNull: true,
    },

    newValue: {
      type: DataTypes.JSON,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
  }
);

/* associations */
Action.associate = (models) => {
  Action.belongsTo(models.User, {
    foreignKey: "actorId",
    as: "actor",
  });
};

export default Action;
