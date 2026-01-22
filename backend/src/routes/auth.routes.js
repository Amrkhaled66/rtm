import express from "express";
import { signupUser, signinUser } from "#src/controllers/auth.controller.js";

const router = express.Router();

router.post("/signin", signinUser);
router.post("/signup", signupUser);

export default router;
