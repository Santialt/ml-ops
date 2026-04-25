import { Router } from "express";

import {
  addSupplier,
  editSupplier,
  getSupplier,
  getSuppliers,
  removeSupplier
} from "./suppliers.service.js";

export const suppliersRouter = Router();

suppliersRouter.get("/", (req, res, next) => {
  try {
    res.json(getSuppliers());
  } catch (err) {
    next(err);
  }
});

suppliersRouter.get("/:id", (req, res, next) => {
  try {
    res.json(getSupplier(Number(req.params.id)));
  } catch (err) {
    next(err);
  }
});

suppliersRouter.post("/", (req, res, next) => {
  try {
    res.status(201).json(addSupplier(req.body));
  } catch (err) {
    next(err);
  }
});

suppliersRouter.put("/:id", (req, res, next) => {
  try {
    res.json(editSupplier(Number(req.params.id), req.body));
  } catch (err) {
    next(err);
  }
});

suppliersRouter.delete("/:id", (req, res, next) => {
  try {
    removeSupplier(Number(req.params.id));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});
