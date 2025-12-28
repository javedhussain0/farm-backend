import { Request, Response } from "express";
import { redis } from "../config/redis";

export async function webhookHandler(req: Request, res: Response) {
  const eventId = req.headers["x-event-id"] as string;
  if (!eventId) return res.status(400).send("Missing event id");

  if (await redis.get(`event:${eventId}`))
    return res.status(200).send("Duplicate");

  await redis.set(`event:${eventId}`, "1", { EX: 86400 });

  console.log("Webhook data:", req.body);
  res.sendStatus(200);
}
