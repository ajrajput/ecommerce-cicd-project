import { Router } from "express";
import {
  register,
  login,
  getMe,
} from "../controllers/auth.controller.js";

import { validate } from "../middleware/validate.js";
import { authenticate } from "../middleware/authenticate.js";

import {
  registerSchema,
  loginSchema,
} from "../validators/auth.validator.js";

const router = Router();

// Public routes
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

// Protected routes
router.get("/me", authenticate, getMe);

export default router;
