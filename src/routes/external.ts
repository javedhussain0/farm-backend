import { Router } from "express";
import { fetchExternalData } from "../external/apiA.service";
import { webhookHandler } from "../external/apiB.webhook";

const router = Router();

router.get("/sync", async (_, res) => {
  const data = await fetchExternalData();
  res.json({ data });
});

router.post("/webhook", webhookHandler);
export default router;
