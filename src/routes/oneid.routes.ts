import { Router } from "express";
import { OneIdController } from "../controllers/oneid.controller";

const router = Router();

router.get("/login", OneIdController.redirectToOneId);
router.get("/callback", OneIdController.callback);

export default router;