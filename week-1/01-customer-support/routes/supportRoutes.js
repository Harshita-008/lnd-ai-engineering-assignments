import { Router } from "express";
import { createReply } from "../controllers/supportController.js";

const router = Router();

router.post("/reply", createReply);

export default router;
