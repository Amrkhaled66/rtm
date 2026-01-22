// controllers/attendance.controller.js
import {
  // getTodayAttendanceList,
  markAttendanceBulk,
} from "#src/services/attendance.service.js";

// export async function getToday(req, res) {
//   const { teamId } = req.query;
//   const today = new Date().toISOString().split("T")[0];

//   const list = await getTodayAttendanceList({
//     teamId,
//     date: today,
//   });

//   res.json({ success: true, data: list });
// }

export async function mark(req, res) {
  const supervisorId = req.user.id;
  const { records, date } = req.body;

  if (!Array.isArray(records) || records.length === 0) {
    return res.status(400).json({
      success: false,
      message: "records array is required",
    });
  }

  const attendanceDate =
    date || new Date().toISOString().split("T")[0];

  await markAttendanceBulk({
    date: attendanceDate,
    records,
    supervisorId,
  });

  res.json({
    success: true,
    message: "Attendance saved successfully",
  });
}
