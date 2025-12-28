import axios from "axios";
import { redis } from "../config/redis";

const TOKEN_KEY = "oauth:token";
let inFlight: Promise<string> | null = null;

export async function getAccessToken(): Promise<string> {
  const cached = await redis.get(TOKEN_KEY);
  if (cached) return cached;

  if (inFlight) return inFlight;

  inFlight = fetchToken();
  try {
    return await inFlight;
  } finally {
    inFlight = null;
  }
}

async function fetchToken(): Promise<string> {
  const res = await axios.post(process.env.OAUTH_TOKEN_URL!, {
    grant_type: "client_credentials",
    client_id: process.env.OAUTH_CLIENT_ID,
    client_secret: process.env.OAUTH_CLIENT_SECRET
  });

  await redis.set(TOKEN_KEY, res.data.access_token, {
    EX: res.data.expires_in - 30
  });

  return res.data.access_token;
}
