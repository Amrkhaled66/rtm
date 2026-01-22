import express from "express";

import authRoutes from "./auth.routes.js";
import attendanceRoutes from "./attendance.routes.js";
import userRoutes from "./user.routes.js";
import teamRoutes from "./team.routes.js";

const router = express.Router();
router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/attendance", attendanceRoutes);
router.use("/teams", teamRoutes);

export default router;