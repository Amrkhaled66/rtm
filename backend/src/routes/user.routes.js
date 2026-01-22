import express from "express";
import {
  create,
  listByTeam,
} from "#src/controllers/user.controller.js";
import authMiddleware from "#src/middlewares/auth.middleware.js";
import { allowRoles } from "#src/middlewares/role.middleware.js";
import { USER_ROLES } from "#src/constants/roles.js";
const router = express.Router();

router.post(
  "/",
  authMiddleware,
  allowRoles(USER_ROLES.HEAD,USER_ROLES.SUPERVISOR),
  create
);


router.get(
  "/",
  authMiddleware,
  allowRoles(USER_ROLES.SUPERVISOR, USER_ROLES.HEAD),
  listByTeam
);

export default router;
