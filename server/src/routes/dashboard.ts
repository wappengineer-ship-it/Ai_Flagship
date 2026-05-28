import { Router } from "express";
import { getDashboardData } from "../services/dashboardService.js";

export const dashboardRouter = Router();

dashboardRouter.get("/", (_request, response) => {
  response.json(getDashboardData());
});
