import { Router, type IRouter } from "express";
import healthRouter from "./health";
import { stratiqRouter } from "./stratiq";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/api/stratiq", stratiqRouter);

export default router;
