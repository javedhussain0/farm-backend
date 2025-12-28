import express from "express";
import products from "./routes/products";
import external from "./routes/external";
import { rateLimiter } from "./middleware/rateLimiter";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(express.json());
app.use(rateLimiter);

app.use("/products", products);
app.use("/external", external);

app.use(errorHandler);
export default app;
