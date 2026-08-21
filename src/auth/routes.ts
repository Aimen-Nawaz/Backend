import { Router } from "express";
import { login, me, register, resetPassword, verifyEmail } from "./controllers.ts";
import { verifyToken } from "./middleware.ts";

const router = Router()

router.post('/register', register)
router.post("/login", login);
router.get("/me", verifyToken, me);
router.post("/verify-email", verifyEmail)
router.patch("/reset-password", resetPassword)



export default router

