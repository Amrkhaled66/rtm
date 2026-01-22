import express from "express";
import {
  create,
  list,
  myTeam,
  update,
  remove,
} from "#src/controllers/team.controller.js";

import authMiddleware from "#src/middlewares/auth.middleware.js";
import { allowRoles } from "#src/middlewares/role.middleware.js";

const router = express.Router();
import { USER_ROLES } from "#src/constants/roles.js";
/**
 * CREATE TEAM
 * POST /teams
 * Head only
 */
router.post(
  "/",
  authMiddleware,
  allowRoles(USER_ROLES.HEAD),
  create
);

/**
 * GET ALL TEAMS
 * GET /teams
 * Head only
 */
router.get(
  "/",
  authMiddleware,
  allowRoles(USER_ROLES.HEAD),
  list
);

/**
 * GET MY TEAM
 * GET /teams/me
 * Supervisor only
 */
router.get(
  "/:id",
  authMiddleware,
  allowRoles(USER_ROLES.SUPERVISOR,USER_ROLES.HEAD),
  myTeam
);


/**
 * UPDATE TEAM
 * PATCH /teams/:teamId
 * Head only
 */
router.patch(
  "/:teamId",
  authMiddleware,
  allowRoles(USER_ROLES.HEAD),
  update
);

/**
 * DELETE TEAM
 * DELETE /teams/:teamId
 * Head only
 */
router.delete(
  "/:teamId",
  authMiddleware,
  allowRoles(USER_ROLES.HEAD),
  remove
);


export default router;
