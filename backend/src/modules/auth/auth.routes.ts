import { Router } from "express";
import { login, me } from "./auth.controller";
import { validate } from "../../middleware/validate";
import { loginSchema } from "./auth.validation";
import { protect } from "../../middleware/auth";

const router = Router();

router.post("/login", validate(loginSchema), login);
router.get("/me", protect, me);

export default router;