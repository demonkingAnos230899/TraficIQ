import { Router, type IRouter } from "express";
import healthRouter from "./health";
import jurisdictionsRouter from "./jurisdictions";
import lawsRouter from "./laws";
import challanRouter from "./challan";
import chatRouter from "./chat";

const router: IRouter = Router();

router.use(healthRouter);
router.use(jurisdictionsRouter);
router.use(lawsRouter);
router.use(challanRouter);
router.use(chatRouter);

export default router;
