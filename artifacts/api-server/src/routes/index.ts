import { Router, type IRouter } from "express";
import healthRouter from "./health";
import { stratiqRouter } from "./stratiq";
import { contactRouter } from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/api/stratiq", stratiqRouter);
router.use("/api/contact", contactRouter);

export default router;
