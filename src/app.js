import express from "express";
import { calculateFee, SUPPORTED_METHODS } from "./fees.js";

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/methods", (_req, res) => {
    res.json({ methods: SUPPORTED_METHODS });
  });

  app.post("/fees", (req, res) => {
    const { amount, method } = req.body ?? {};
    try {
      const fee = calculateFee(amount, method);
      const total = Math.round((amount + fee) * 100) / 100;
      res.json({ amount, method, fee, total });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return app;
}
