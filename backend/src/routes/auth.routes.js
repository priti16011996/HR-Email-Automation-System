import express from "express";

import {
  register,
  login,
  getMe,
  registerSchema,
  loginSchema,
} from "../controllers/auth.controller.js";

import { validate } from "../middleware/validate.middleware.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);

router.post("/login", validate(loginSchema), login);

router.get("/me", protect, getMe);

export default router;
