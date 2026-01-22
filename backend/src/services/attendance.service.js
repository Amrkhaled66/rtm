import { AttendanceLog, Action } from "#src/models/index.js";
import sequelize from "#src/config/db.js";

export async function markAttendanceBulk({
  date,
  records,
  supervisorId,
}) {
  return await sequelize.transaction(async (transaction) => {
    for (const record of records) {
      const { agentId, status, lateDegree } = record;

      // rule: late must have degree
      if (status === "late" && !lateDegree) {
        throw new Error("Late degree is required");
      }

      // upsert attendance (one row per agent per day)
      const [attendance] = await AttendanceLog.upsert(
        {
          agentId,
          date,
          status,
          lateDegree: status === "late" ? lateDegree : null,
          checkedBy: supervisorId,
        },
        { transaction }
      );

      // log action
      await Action.create(
        {
          actorId: supervisorId,
          actionType: "ATTENDANCE_MARKED",
          entityType: "attendance",
          entityId: attendance.id,
          newValue: { status, lateDegree },
        },
        { transaction }
      );
    }

    return true;
  });
}