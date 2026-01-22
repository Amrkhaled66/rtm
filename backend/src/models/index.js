import User from "./User.js";
import Team from "./Team.js";
import ShiftAssignment from "./ShiftAssignment.js";
import AttendanceLog from "./AttendanceLog.js";
import Request from "./Request.js";
import Action from "./Action.js";
import Organization from "./Organization.js";
// collect models
const models = {
  User,
  Team,
  ShiftAssignment,
  AttendanceLog,
  Request,
  Action,
  Organization,
};

// run associations
Object.values(models).forEach((model) => {
  if (model.associate) {
    model.associate(models);
  }
});

// export all models
export default models;

// ALSO export named (important)
export {
  User,
  Team,
  ShiftAssignment,
  AttendanceLog,
  Request,
  Action,
  Organization,
};
