import { Router } from "express";

import { calculateMargin } from "./margin.service.js";

export const marginRouter = Router();

marginRouter.post("/calculate", (req, res, next) => {
  try {
    res.json(calculateMargin(req.body));
  } catch (err) {
    next(err);
  }
});
