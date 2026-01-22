import express from "express";
import {
  // getToday,
  mark,
} from "#src/controllers/attendance.controller.js";
import authMiddleware from "#src/middlewares/auth.middleware.js";
import { allowRoles } from "#src/middlewares/role.middleware.js";
import { USER_ROLES } from "#src/constants/roles.js";
const router = express.Router();

// router.get(
//   "/today",
//   authMiddleware,
//   allowRoles("supervisor", "head"),
//   getToday
// );

router.post(
  "/mark",
  authMiddleware,
  allowRoles(USER_ROLES.SUPERVISOR,USER_ROLES.HEAD),
  mark
);

export default router;
