import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";

const Request = sequelize.define(
  "Request",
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

    type: {
      type: DataTypes.ENUM(
        "late",
        "sick",
        "remote",
        "early_leave",
        "holiday",
        "shift_swap"
      ),
      allowNull: false,
    },

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    // used only for swap
    swapWithAgentId: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    reason: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected"),
      defaultValue: "pending",
    },

    approvedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },

    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
  }
);

/* associations */
Request.associate = (models) => {
  Request.belongsTo(models.User, {
    foreignKey: "agentId",
    as: "agent",
  });

  Request.belongsTo(models.User, {
    foreignKey: "swapWithAgentId",
    as: "swapWith",
  });

  Request.belongsTo(models.User, {
    foreignKey: "approvedBy",
    as: "approver",
  });
};

export default Request;
