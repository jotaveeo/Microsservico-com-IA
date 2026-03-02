import { Router } from "express";
import { summarize } from "../controllers/summary.controller.js";
import { validate } from "../middlewares/validate.js";
import { summarySchema } from "../schemas/summary.schema.js";

const router = Router();

// Rota de sumarização passando pela validação estrita do Zod
router.post("/sumarizar", validate(summarySchema), summarize);

export default router;
