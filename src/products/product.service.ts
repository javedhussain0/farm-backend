import { redis } from "../config/redis";
import { queryProducts } from "./product.repo";

export async function getProducts(params: any) {
  const key = `products:${JSON.stringify(params)}`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const data = await queryProducts(params);
  await redis.set(key, JSON.stringify(data), { EX: 30 });

  return data;
}
