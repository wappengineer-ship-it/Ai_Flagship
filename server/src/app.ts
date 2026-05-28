import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config.js";
import { dashboardRouter } from "./routes/dashboard.js";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.nodeEnv === "production" ? config.clientUrl : true
  })
);
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "ai-flagship-api" });
});

app.use("/api/dashboard", dashboardRouter);
