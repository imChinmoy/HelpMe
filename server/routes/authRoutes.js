import express from "express";
import { registerCitizen, registerPolice, login } from "../controllers/authController.js";

const router = express.Router();

router.post("/register-citizen", registerCitizen);
router.post("/register-police", registerPolice);
router.post("/login", login);

export default router;
