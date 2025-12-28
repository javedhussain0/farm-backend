import dotenv from "dotenv";
import app from "./app";
import { connectRedis } from "./config/redis";
dotenv.config();

(async () => {
  try {
    await connectRedis();

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Startup failed:", err);
    process.exit(1);
  }
})();
