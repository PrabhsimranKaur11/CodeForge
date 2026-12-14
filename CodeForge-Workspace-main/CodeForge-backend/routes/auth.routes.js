import express from "express";
import { register, login, logout, getMe, codeLogin, updatePassword } from "../controllers/auth.controller.js";
import protectRoute from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/code-login", codeLogin);
router.post("/update-password", protectRoute, updatePassword);
router.post("/logout", protectRoute, logout);
router.get("/me", protectRoute, getMe);

export default router;
