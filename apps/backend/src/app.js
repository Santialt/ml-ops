import cors from "cors";
import express from "express";

import { healthRouter } from "./modules/health/health.routes.js";
import { marginRouter } from "./modules/margin/margin.routes.js";
import { productsRouter } from "./modules/products/products.routes.js";
import { suppliersRouter } from "./modules/suppliers/suppliers.routes.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/api/health", healthRouter);
  app.use("/api/margin", marginRouter);
  app.use("/api/suppliers", suppliersRouter);
  app.use("/api/products", productsRouter);

  app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
  });

  app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = status === 500 ? "Internal server error" : err.message;

    if (status === 500) {
      console.error(err);
    }

    res.status(status).json({ error: message });
  });

  return app;
}
