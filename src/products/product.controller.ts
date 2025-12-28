import { Request, Response } from "express";
import { getProducts } from "./product.service";

export async function listProducts(req: Request, res: Response) {
  const data = await getProducts(req.query);
  res.json({ data });
}
