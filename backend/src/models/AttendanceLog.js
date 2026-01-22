import { DataTypes } from "sequelize";
import sequelize from "#src/config/db.js";

const AttendanceLog = sequelize.define(
  "AttendanceLog",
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

    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("present", "late", "absent", "sick", "remote"),
      allowNull: false,
    },

    lateDegree: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: {
        min: 1,
        max: 4,
      },
    },

    checkedBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    checkedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: true,
    engine: "InnoDB",
    indexes: [
      {
        unique: true,
        fields: ["agentId", "date"],
      },
    ],
  }
);

/* associations */
AttendanceLog.associate = (models) => {
  AttendanceLog.belongsTo(models.User, {
    foreignKey: "agentId",
    as: "agent",
  });

  AttendanceLog.belongsTo(models.User, {
    foreignKey: "checkedBy",
    as: "checker",
  });
};

export default AttendanceLog;
